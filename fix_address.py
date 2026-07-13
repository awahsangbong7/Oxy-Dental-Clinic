with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()
content = content.replace("Up-station opposite governor's office, Bamenda, NW Region", "Council Market, Adjacent upper entrance motor park, Bamenda, Cameroon")
with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)

with open('src/pages/Contact.tsx', 'r') as f:
    content = f.read()
content = content.replace("Up-station opposite governor's office, Bamenda, NW Region", "Council Market, Adjacent upper entrance motor park, Bamenda, Cameroon")
with open('src/pages/Contact.tsx', 'w') as f:
    f.write(content)
