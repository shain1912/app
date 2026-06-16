import sys, json
from ultralytics import YOLO

# 실제 모델 실행 → viz 타입 형태 JSON. 사용: python run_model.py <task> <weights> <image>
KO = {
    "person": "사람", "car": "자동차", "bus": "버스", "truck": "트럭", "bicycle": "자전거",
    "motorcycle": "오토바이", "dog": "개", "cat": "고양이", "traffic light": "신호등",
    "backpack": "가방", "handbag": "핸드백", "umbrella": "우산", "cell phone": "휴대폰",
}
COLOR = {"person": 2, "car": 3, "bus": 3, "truck": 3}  # viz classBox 인덱스(없으면 cls%8)


def main():
    task, weights, image = sys.argv[1], sys.argv[2], sys.argv[3]
    model = YOLO(weights)
    res = model(image, verbose=False)[0]
    names = res.names
    out = {"task": task, "weights": weights, "image": image, "mock": False}

    if task == "detect":
        boxes = []
        for b in res.boxes:
            x1, y1, x2, y2 = b.xyxy[0].tolist()
            en = names[int(b.cls)]
            boxes.append({
                "x": round(x1), "y": round(y1), "w": round(x2 - x1), "h": round(y2 - y1),
                "label": KO.get(en, en), "score": round(float(b.conf), 3),
                "cls": COLOR.get(en, int(b.cls) % 8),
            })
        out["boxes"] = boxes
        out["imgsize"] = [res.orig_shape[1], res.orig_shape[0]]  # [w, h]
    print(json.dumps(out, ensure_ascii=False))


if __name__ == "__main__":
    main()
