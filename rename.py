with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

content = content.replace('/img_slide_1.jpeg', '/img21.jpg')
content = content.replace('/img_slide_2.jpeg', '/img22.jpg')
content = content.replace('/img_slide_3.jpeg', '/img23.jpg')
content = content.replace('/img_slide_4.jpeg', '/img24.jpg')

with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)
