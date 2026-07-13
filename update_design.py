import re

with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

bg_old = '<div className="absolute inset-0 bg-[url(\'/img6.jpg\')] opacity-10 bg-cover bg-center"></div>'
bg_new = ''

content = content.replace(bg_old, bg_new)

with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)
