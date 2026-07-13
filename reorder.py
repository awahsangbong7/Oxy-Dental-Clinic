import re

with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

# find LOCATION & CONTACT section
loc_start = content.find('{/* LOCATION & CONTACT */}')
faq_start = content.find('{/* FREQUENTLY ASKED QUESTIONS */}')
cta_start = content.find('{/* FINAL CALL TO ACTION */}')

loc_block = content[loc_start:faq_start]
faq_block = content[faq_start:cta_start]

# reorder
new_content = content[:loc_start] + faq_block + loc_block + content[cta_start:]

with open('src/pages/Home.tsx', 'w') as f:
    f.write(new_content)
