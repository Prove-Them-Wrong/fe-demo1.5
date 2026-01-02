#!/usr/bin/env python3
"""
Convert TypeScript JSX files to plain JavaScript JSX
Removes interfaces, type annotations, and generic types
"""

import re
import os
import sys

def remove_interfaces(content):
    """Remove interface declarations"""
    # Remove multi-line interface blocks
    pattern = r'^interface\s+\w+\s*\{[^}]*\}\s*\n?'
    content = re.sub(pattern, '', content, flags=re.MULTILINE)
    return content

def remove_type_annotations(content):
    """Remove TypeScript type annotations from function parameters and variables"""
    
    # Remove }: TypeName) patterns (destructured props with type)
    content = re.sub(r'\}:\s*\w+\)', '})', content)
    
    # Remove : TypeName) patterns (simple param type)
    content = re.sub(r'(\w+):\s*[\w<>\[\]|]+\)', r'\1)', content)
    
    # Remove <{ key: type }> generic from useParams, useState etc
    content = re.sub(r'useParams<\{[^}]+\}>\(\)', 'useParams()', content)
    content = re.sub(r'useState<[^>]+>\(', 'useState(', content)
    
    # Remove : Type from const/let declarations
    content = re.sub(r'(const|let|var)\s+(\w+):\s*[\w<>\[\]|]+\s*=', r'\1 \2 =', content)
    
    # Remove "as any" and "as Type" casts
    content = re.sub(r'\s+as\s+\w+', '', content)
    
    # Remove generic types from function calls like func<Type>()
    content = re.sub(r'(\w+)<[\w\[\]<>,\s|]+>\(', r'\1(', content)
    
    return content

def process_file(filepath):
    """Process a single file"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # Apply transformations
    content = remove_interfaces(content)
    content = remove_type_annotations(content)
    
    # Clean up multiple blank lines
    content = re.sub(r'\n{3,}', '\n\n', content)
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    return False

def main():
    components_dir = '/home/claude/merged-site/src/components'
    
    files = [f for f in os.listdir(components_dir) if f.endswith('.jsx')]
    
    converted = 0
    for filename in files:
        filepath = os.path.join(components_dir, filename)
        if process_file(filepath):
            print(f"Converted: {filename}")
            converted += 1
    
    print(f"\nTotal files converted: {converted}")

if __name__ == '__main__':
    main()
