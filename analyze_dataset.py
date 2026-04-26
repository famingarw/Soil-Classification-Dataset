import os
import json

def analyze_dataset(base_path):
    dataset_metadata = {
        "original": {},
        "cyaug": {}
    }
    
    sections = {
        "original": "Original-Dataset",
        "cyaug": "CyAUG-Dataset"
    }
    
    for section_key, folder_name in sections.items():
        section_path = os.path.join(base_path, folder_name)
        if not os.path.exists(section_path):
            print(f"Warning: {section_path} not found.")
            continue
            
        print(f"Analyzing {section_key}...")
        with os.scandir(section_path) as it:
            for entry in it:
                if entry.is_dir():
                    soil_type = entry.name
                    print(f"  Scaling {soil_type}...")
                    images = []
                    with os.scandir(entry.path) as img_it:
                        for img_entry in img_it:
                            if img_entry.is_file() and img_entry.name.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                                images.append(img_entry.name)
                    
                    images.sort()
                    dataset_metadata[section_key][soil_type] = {
                        "count": len(images),
                        "samples": images[:8]
                    }
                
    return dataset_metadata

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.abspath(__file__))
    metadata = analyze_dataset(base_dir)
    
    output_path = os.path.join(base_dir, "dataset_metadata.json")
    with open(output_path, "w") as f:
        json.dump(metadata, f, indent=4)
    print(f"Metadata saved to {output_path}")
