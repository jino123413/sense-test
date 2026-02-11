from PIL import Image, ImageDraw
import math
import os

OUTPUT_DIR = r"C:\Users\USER-PC\Desktop\appintoss-project\app-logos"
SIZE = 512


def draw_gradient(draw, size, color_top, color_bottom):
    for y in range(size):
        ratio = y / size
        r = int(color_top[0] + (color_bottom[0] - color_top[0]) * ratio)
        g = int(color_top[1] + (color_bottom[1] - color_top[1]) * ratio)
        b = int(color_top[2] + (color_bottom[2] - color_top[2]) * ratio)
        draw.line([(0, y), (size, y)], fill=(r, g, b))


def create_sense_test_icon():
    """눈치 있는 사람: stylized eye on sky blue gradient."""
    bg = Image.new('RGB', (SIZE, SIZE))
    bg_draw = ImageDraw.Draw(bg)
    # Sky blue gradient: lighter top → deeper bottom
    draw_gradient(bg_draw, SIZE, (56, 189, 248), (2, 132, 199))

    bg_img = Image.new('RGBA', (SIZE, SIZE))
    bg_img.paste(bg, (0, 0))
    draw = ImageDraw.Draw(bg_img)

    cx, cy = SIZE // 2, SIZE // 2 - 10  # slightly above center

    # === Eye Shape (almond/leaf shape using bezier-like polygon) ===
    eye_points = []
    # Top lid curve
    for i in range(60):
        t = i / 59
        x = cx - 190 + 380 * t
        # Parabolic curve for upper lid
        y_offset = -95 * math.sin(t * math.pi)
        eye_points.append((x, cy + y_offset))
    # Bottom lid curve (reverse)
    for i in range(60):
        t = 1 - i / 59
        x = cx - 190 + 380 * t
        y_offset = 95 * math.sin(t * math.pi)
        eye_points.append((x, cy + y_offset))

    # Draw eye white (slightly transparent)
    draw.polygon(eye_points, fill=(255, 255, 255, 200))
    # Eye outline
    draw.polygon(eye_points, outline=(255, 255, 255, 255))

    # === Iris (outer) ===
    iris_r = 72
    draw.ellipse(
        [cx - iris_r, cy - iris_r, cx + iris_r, cy + iris_r],
        fill=(14, 165, 233, 180)  # sky blue semi-transparent
    )

    # === Inner iris ring ===
    inner_r = 55
    draw.ellipse(
        [cx - inner_r, cy - inner_r, cx + inner_r, cy + inner_r],
        fill=(3, 105, 161, 200)  # darker blue
    )

    # === Pupil ===
    pupil_r = 30
    draw.ellipse(
        [cx - pupil_r, cy - pupil_r, cx + pupil_r, cy + pupil_r],
        fill=(15, 23, 42, 255)  # near black
    )

    # === Highlight / reflection ===
    hx, hy = cx + 18, cy - 18
    draw.ellipse([hx - 12, hy - 12, hx + 12, hy + 12], fill=(255, 255, 255, 220))
    # Smaller secondary highlight
    hx2, hy2 = cx - 14, cy + 14
    draw.ellipse([hx2 - 6, hy2 - 6, hx2 + 6, hy2 + 6], fill=(255, 255, 255, 140))

    # === Subtle eyelid line (upper) ===
    upper_lid = []
    for i in range(80):
        t = i / 79
        x = cx - 200 + 400 * t
        y_offset = -105 * math.sin(t * math.pi)
        upper_lid.append((x, cy + y_offset))
    for i in range(len(upper_lid) - 1):
        draw.line([upper_lid[i], upper_lid[i + 1]], fill=(255, 255, 255, 120), width=3)

    # === Small sparkles around the eye ===
    sparkles = [
        (100, 130, 5), (420, 110, 4), (80, 340, 4),
        (440, 350, 5), (380, 80, 3), (130, 420, 4),
        (350, 440, 3), (70, 230, 3), (450, 230, 3),
    ]
    for sx, sy, sr in sparkles:
        draw.line([(sx - sr, sy), (sx + sr, sy)], fill=(255, 255, 255, 100), width=1)
        draw.line([(sx, sy - sr), (sx, sy + sr)], fill=(255, 255, 255, 100), width=1)

    # No rounded mask — platform handles corner rounding
    path_512 = os.path.join(OUTPUT_DIR, "sense-test.png")
    bg_img.save(path_512)
    print(f"OK: {path_512}")

    output_600 = bg_img.resize((600, 600), Image.LANCZOS)
    path_600 = os.path.join(OUTPUT_DIR, "sense-test-600.png")
    output_600.save(path_600)
    print(f"OK: {path_600}")


create_sense_test_icon()
