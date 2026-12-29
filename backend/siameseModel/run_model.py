from pathlib import Path
from insightface.app import FaceAnalysis

MODEL_ROOT = Path(__file__).resolve().parents[1] / ".insightface"

face_app = FaceAnalysis(
    name='buffalo_m',
    root=str(MODEL_ROOT),
    allowed_modules=['detection', 'recognition'],
    providers=['CPUExecutionProvider']
)

face_app.prepare(
    ctx_id=-1,
    det_size=(320, 320)
)

print("Models loaded successfully!")
print(f"Detection model: {face_app.models['detection'].__class__.__name__}")
print(f"Recognition model: {face_app.models['recognition'].__class__.__name__}")
