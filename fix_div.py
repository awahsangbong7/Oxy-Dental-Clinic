with open('src/pages/Contact.tsx', 'r') as f:
    content = f.read()

content = content.replace('{/* Right Column: Sleek Inquiry Form */}', '</div>\n            {/* Right Column: Sleek Inquiry Form */}')

with open('src/pages/Contact.tsx', 'w') as f:
    f.write(content)
