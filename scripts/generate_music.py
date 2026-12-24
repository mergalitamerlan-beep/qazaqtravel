"""Сайттың фондық музыкасы: домбыра тембріне ұқсас авторлық амбиент.

Дыбыс толығымен осы скриптпен синтезделеді (Карплус — Стронг алгоритмі),
сондықтан авторлық құқық шектеулері жоқ. Қайта жасау:
    python3 scripts/generate_music.py      (numpy және ffmpeg қажет)
"""
import subprocess, wave
from pathlib import Path
import numpy as np

SR = 32000
BEAT = 60 / 76
BARS = 24
rng = np.random.default_rng(7)
N = int(BARS * 4 * BEAT * SR)
mix = np.zeros((N, 2))


def pluck(freq, dur, bright=0.5):
    n = int(dur * SR)
    p = max(2, int(SR / freq))
    blocks = n // p + 2
    buf = rng.uniform(-1, 1, p)
    for _ in range(int(6 - 5 * bright)):
        buf = (buf + np.roll(buf, 1)) / 2
    buf -= buf.mean()
    out = np.empty(blocks * p)
    for b in range(blocks):
        out[b * p:(b + 1) * p] = buf
        buf = 0.996 * (0.5 * buf + 0.5 * np.roll(buf, 1))
    out = out[:n] / (np.abs(out[:n]).max() + 1e-9)
    out[-800:] *= np.linspace(1, 0, 800)
    return out


def add(sig, t, vol, pan):
    idx = (int(t * SR) + np.arange(len(sig))) % N  # цикл үзіліссіз жалғасады
    np.add.at(mix[:, 0], idx, sig * vol * np.sqrt(1 - pan))
    np.add.at(mix[:, 1], idx, sig * vol * np.sqrt(pan))


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


D3, G3 = 50, 55                       # домбыраның квартаға бұралған екі ішегі
phrases = [
    [62, 65, 67, 69, 67, 65, 62, 60],
    [67, 69, 72, 69, 67, 65, 67, 62],
    [69, 72, 74, 72, 69, 67, 65, 67],
    [65, 67, 65, 62, 60, 62, 57, 62],
]
for bar in range(BARS):
    t0 = bar * 4 * BEAT
    for k in range(4):                # төменгі ішектің шабысқа ұқсас ырғағы
        for off, v in ((0, 0.20), (0.5, 0.09), (0.75, 0.13)):
            add(pluck(hz(D3 if (k + bar) % 4 else G3), 1.6, 0.2), t0 + (k + off) * BEAT, v, 0.4)
    if bar % 6 == 5:
        continue                      # тыныс
    for i, note in enumerate(phrases[(bar // 2) % 4]):
        if rng.random() < 0.16:
            continue
        add(pluck(hz(note), 2.6, 0.55), t0 + i * 0.5 * BEAT + rng.normal(0, 0.006), 0.30 + 0.08 * (i % 2 == 0), 0.6)

t = np.arange(N) / SR                 # жел мен дала кеңістігін беретін жұмсақ фон
total = N / SR
for m, amp in ((38, 0.05), (45, 0.04), (50, 0.03), (53, 0.018)):
    f = round(hz(m) * total) / total
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 3 * t / total + m)
    mix[:, 0] += amp * lfo * np.sin(2 * np.pi * f * t)
    mix[:, 1] += amp * lfo * np.sin(2 * np.pi * f * t + 0.7)

wet = np.zeros_like(mix)
for d, g in ((0.031, 0.35), (0.047, 0.3), (0.083, 0.25), (0.131, 0.2), (0.21, 0.15), (0.34, 0.1)):
    wet += g * np.roll(mix[:, ::-1], int(d * SR), axis=0)
mix = np.tanh((mix + 0.6 * wet) * 1.1)
mix *= 0.75 / np.abs(mix).max()

out = Path(__file__).resolve().parent.parent / "public" / "audio"
wav = out / "dala.wav"
with wave.open(str(wav), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-b:a", "128k", str(out / "dala.mp3")], check=True)
wav.unlink()
