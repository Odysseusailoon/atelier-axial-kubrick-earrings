"""Render and assemble the 2.20:1 Kubrick-grammar launch film in Blender 5.3.1.

Uses:
- kubrick-scifi-fable/scripts/kfilm/build.py (build.title_card) for exact Kubrick typography cards.
- kubrick-scifi-fable/scripts/score.py WAV mix (film/audio/mix.wav).
- Blender 5.3.1 VSE with smooth linear axial push-in keyframes on all 30 earring plates (zero aspect distortion).

Run:
    /Users/spacezenmaster/Applications/Blender.app/Contents/MacOS/Blender \
        -b --factory-startup --python-exit-code 1 -P film/render_film.py
"""
import json
import os
import sys

import bpy

sys.dont_write_bytecode = True
SKILL_SCRIPTS = "/Users/spacezenmaster/.claude/skills/kubrick-scifi-fable/scripts"
if SKILL_SCRIPTS not in sys.path:
    sys.path.insert(0, SKILL_SCRIPTS)

from kfilm import build, core, post  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
SHOTLIST_PATH = os.path.join(HERE, "shotlist.json")
EARRINGS_DIR = os.path.join(PROJ, "assets", "earrings")
TITLES_DIR = os.path.join(HERE, "render", "titles")
AUDIO_PATH = os.path.join(HERE, "audio", "mix.wav")
OUT_MP4 = os.path.join(PROJ, "assets", "film", "atelier_axial_kubrick.mp4")


def render_title_card(shot_id, lines, width, height):
    """Render a Kubrick-grammar title card via kfilm.build.title_card to PNG."""
    os.makedirs(TITLES_DIR, exist_ok=True)
    out_png = os.path.join(TITLES_DIR, f"{shot_id}.png")

    sc = core.reset()
    core.setup(sc, width=width, samples=8, engine="CYCLES")
    sc.cycles.device = "CPU"
    sc.render.resolution_y = height

    main_title = lines[0]
    sub_title = lines[1] if len(lines) > 1 else None
    build.title_card(
        sc,
        main_title,
        sub=sub_title,
        color=(0.62, 0.70, 0.76),
        cap_height=0.062,
        y_centre=0.50,
        tracking=1.32,
        word=2.1,
    )
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = out_png
    bpy.ops.render.render(write_still=True)
    print(f"[render_film] rendered title card {shot_id} -> {out_png}")
    return out_png


def hold_strip(strip, frames):
    if hasattr(strip, "right_handle"):
        strip.right_handle = strip.left_handle + frames
    else:
        strip.frame_final_duration = frames


def key_linear_scale(scene, strip, f0, f1, s0, s1):
    strip.transform.filter = "BILINEAR"
    strip.transform.scale_x = s0
    strip.transform.scale_y = s0
    strip.transform.keyframe_insert("scale_x", frame=f0)
    strip.transform.keyframe_insert("scale_y", frame=f0)
    strip.transform.scale_x = s1
    strip.transform.scale_y = s1
    strip.transform.keyframe_insert("scale_x", frame=f1)
    strip.transform.keyframe_insert("scale_y", frame=f1)

    # Set linear interpolation so push-in motion starts immediately at constant Kubrickian velocity
    ad = scene.animation_data
    if ad and ad.action:
        # Blender 5.x layered action compatibility
        curves = []
        if hasattr(ad.action, "layers"):
            for layer in ad.action.layers:
                for strip_a in layer.strips:
                    for cb in getattr(strip_a, "channelbags", []):
                        curves.extend(cb.fcurves)
        elif hasattr(ad.action, "fcurves"):
            curves.extend(ad.action.fcurves)
        for fc in curves:
            if strip.name in fc.data_path:
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR"


def key_fade(strip, f0, f1, a0, a1):
    strip.blend_type = "ALPHA_OVER"
    strip.blend_alpha = a0
    strip.keyframe_insert("blend_alpha", frame=f0)
    strip.blend_alpha = a1
    strip.keyframe_insert("blend_alpha", frame=f1)


def main():
    spec = json.load(open(SHOTLIST_PATH, "r", encoding="utf-8"))
    fps = int(spec.get("fps", 24))
    width = int(spec.get("width", 1280))
    height = int(spec.get("height", 582))

    # 1. Pre-render title cards cleanly in Blender EEVEE
    title_paths = {}
    for s in spec["shots"]:
        if s.get("kind") == "title":
            title_paths[s["id"]] = render_title_card(s["id"], s["lines"], width, height)

    # 2. Verify all earring assets exist
    missing = []
    for s in spec["shots"]:
        if "earring" in s:
            p = os.path.join(EARRINGS_DIR, f"{s['earring']}.jpg")
            if not os.path.isfile(p):
                missing.append(p)
    if missing:
        raise SystemExit(f"[render_film] Missing {len(missing)} earring images: {missing[:5]}")
    if not os.path.isfile(AUDIO_PATH):
        raise SystemExit(f"[render_film] Missing audio mix: {AUDIO_PATH}")

    # 3. Assemble 2.20:1 H.264/AAC launch film in Blender VSE
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    se = sc.sequence_editor_create()

    # Probe first earring dimensions to guarantee exact full-width cover without distortion
    sample_img = bpy.data.images.load(os.path.join(EARRINGS_DIR, "I-01.jpg"))
    img_w, img_h = sample_img.size
    bpy.data.images.remove(sample_img)
    base_cover = max(width / img_w, 0.955)  # 1280 / 1344 = 0.9524 -> 0.955 fills 100% width with 0 side bars

    frame = 1
    for idx, s in enumerate(spec["shots"]):
        dur_frames = max(1, int(round(s["dur_s"] * fps)))
        kind = s.get("kind")
        if kind == "black":
            frame += dur_frames
            continue

        channel = 2 + (idx % 2)
        if kind == "title":
            img_path = title_paths[s["id"]]
            st = se.strips.new_image(s["id"], img_path, channel, frame)
            hold_strip(st, dur_frames)
            if s.get("fade_out_s"):
                fo = max(1, int(round(s["fade_out_s"] * fps)))
                key_fade(st, frame + dur_frames - fo, frame + dur_frames - 1, 1.0, 0.0)
        else:
            img_path = os.path.join(EARRINGS_DIR, f"{s['earring']}.jpg")
            st = se.strips.new_image(s["id"], img_path, channel, frame)
            hold_strip(st, dur_frames)
            z0 = base_cover * float(s.get("zoom0", 1.0))
            z1 = base_cover * float(s.get("zoom1", 1.07))
            key_linear_scale(sc, st, frame, frame + dur_frames - 1, z0, z1)

        frame += dur_frames

    total_frames = frame - 1
    se.strips.new_sound("kubrick_score", AUDIO_PATH, 1, 1)

    r = sc.render
    r.resolution_x = width
    r.resolution_y = height
    r.resolution_percentage = 100
    r.fps = fps
    r.fps_base = 1.0
    sc.frame_start = 1
    sc.frame_end = total_frames
    r.image_settings.media_type = "VIDEO"
    r.image_settings.file_format = "FFMPEG"
    r.ffmpeg.format = "MPEG4"
    r.ffmpeg.codec = "H264"
    r.ffmpeg.constant_rate_factor = "MEDIUM"
    r.ffmpeg.ffmpeg_preset = "GOOD"
    r.ffmpeg.gopsize = fps
    r.ffmpeg.audio_codec = "AAC"
    r.ffmpeg.audio_bitrate = 256
    r.ffmpeg.audio_mixrate = 48000
    r.ffmpeg.audio_channels = "STEREO"
    r.use_file_extension = False
    os.makedirs(os.path.dirname(OUT_MP4), exist_ok=True)
    r.filepath = OUT_MP4
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"

    print(f"[render_film] Encoding {total_frames} frames ({total_frames/fps:.2f}s) at {width}x{height} -> {OUT_MP4}")
    bpy.ops.render.render(animation=True)
    if not os.path.isfile(OUT_MP4):
        raise SystemExit(f"[render_film] Failed to write {OUT_MP4}")
    print(f"[render_film] SUCCESS: {OUT_MP4} ({os.path.getsize(OUT_MP4) / (1024*1024):.2f} MB)")


if __name__ == "__main__":
    main()
