import sys
import json
from pptx import Presentation
from pptx.util import Inches, Pt

def create_presentation(data):
    prs = Presentation()
    
    slides_data = data.get('slides', [])
    output_path = data.get('outputPath', 'output.pptx')

    for slide_data in slides_data:
        layout_name = slide_data.get('layout', 'content')
        
        # Map simplified layout names to PPTX layout indices (approximate)
        # 0: Title, 1: Title and Content, 2: Section Header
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
            
        # Set Content (Bullets)
        content_items = slide_data.get('content', [])
        if layout_name == 'content' and content_items:
            # Find the placeholder for body text
            body_shape = None
            for shape in slide.placeholders:
                if shape.placeholder_format.idx == 1:
                    body_shape = shape
                    break
            
            if body_shape:
                tf = body_shape.text_frame
                tf.clear()  # Clear existing default text
                
                for i, item in enumerate(content_items):
                    p = tf.add_paragraph() if i > 0 else tf.paragraphs[0]
                    p.text = item
                    p.level = 0
                    p.font.size = Pt(18)

        # Set Speaker Notes
        notes = slide_data.get('notes', '')
        if notes:
            notes_slide = slide.notes_slide
            notes_slide.notes_text_frame.text = notes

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
