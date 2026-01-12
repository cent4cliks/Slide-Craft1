import sys
import json
from pptx import Presentation
from pptx.util import Inches, Pt

from pptx.dml.color import RGBColor

def create_presentation(data):
    prs = Presentation()
    
    slides_data = data.get('slides', [])
    output_path = data.get('outputPath', 'output.pptx')

    # Process slides
    for slide_data in slides_data:
        layout_name = slide_data.get('layout', 'content')
        layout_index = 1
        if layout_name == 'title':
            layout_index = 0
        elif layout_name == 'section':
            layout_index = 2
            
        slide_layout = prs.slide_layouts[layout_index]
        slide = prs.slides.add_slide(slide_layout)
        
        # Set Title
        title = slide_data.get('title', '')
        if slide.shapes.title:
            slide.shapes.title.text = title
            # Consultant style: Dark blue titles
            for paragraph in slide.shapes.title.text_frame.paragraphs:
                for run in paragraph.runs:
                    run.font.color.rgb = RGBColor(0, 32, 96)
                    run.font.bold = True
            
        # Set Content (Bullets)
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
                    p.font.color.rgb = RGBColor(64, 64, 64)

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
