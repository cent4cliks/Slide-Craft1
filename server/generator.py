import sys
import json
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RgbColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

# Professional color scheme - Navy/Slate theme
COLORS = {
    "navy": RgbColor(0x1e, 0x3a, 0x5f),      # Deep Navy for titles
    "dark_gray": RgbColor(0x37, 0x47, 0x4f),  # Dark Gray for body text
    "slate": RgbColor(0x60, 0x7d, 0x8b),      # Slate for secondary text
    "white": RgbColor(0xff, 0xff, 0xff),
    "light_bg": RgbColor(0xf8, 0xfa, 0xfc),   # Light background
}

def create_presentation(data):
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    
    slides_data = data.get('slides', [])
    output_path = data.get('outputPath', 'output.pptx')

    for slide_data in slides_data:
        layout_name = slide_data.get('layout', 'content')
        layout_index = 1
        if layout_name == 'title':
            layout_index = 0
        elif layout_name == 'section':
            layout_index = 2
            
        slide_layout = prs.slide_layouts[layout_index]
        slide = prs.slides.add_slide(slide_layout)
        
        # Set Title with navy color
        title = slide_data.get('title', '')
        if slide.shapes.title:
            slide.shapes.title.text = title
            for paragraph in slide.shapes.title.text_frame.paragraphs:
                paragraph.font.color.rgb = COLORS["navy"]
                paragraph.font.bold = True
                if layout_name == 'title':
                    paragraph.font.size = Pt(44)
                else:
                    paragraph.font.size = Pt(32)
            
        # Set Content (Bullets) with dark gray color
        content_items = slide_data.get('content', [])
        if layout_name == 'content' and content_items:
            body_shape = next((s for s in slide.placeholders if s.placeholder_format.idx == 1), None)
            if body_shape and hasattr(body_shape, 'text_frame'):
                tf = body_shape.text_frame
                tf.clear()
                for item in content_items:
                    p = tf.add_paragraph()
                    p.text = item
                    p.level = 0
                    p.font.size = Pt(18)
                    p.font.color.rgb = COLORS["dark_gray"]
                    p.space_after = Pt(12)

        # Set Speaker Notes
        notes = slide_data.get('notes', '')
        if notes:
            slide.notes_slide.notes_text_frame.text = notes

    prs.save(output_path)
    print(f"Presentation saved to {output_path}")

if __name__ == "__main__":
    try:
        input_data = sys.stdin.read()
        if not input_data:
            print("No input data provided")
            sys.exit(1)
            
        data = json.loads(input_data)
        create_presentation(data)
    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        sys.exit(1)
