from pathlib import Path
from insightface.app import FaceAnalysis

MODEL_ROOT = Path(__file__).resolve().parents[1] / ".insightface"

app = FaceAnalysis(
    name='buffalo_sc',
    root=str(MODEL_ROOT),
    allowed_modules=['detection', 'recognition'],
    providers=['CPUExecutionProvider']
)

app.prepare(
    ctx_id=-1,
    det_size=(320, 320)
)

print("Models loaded successfully!")
print(f"Detection model: {app.models['detection'].__class__.__name__}")
print(f"Recognition model: {app.models['recognition'].__class__.__name__}")
