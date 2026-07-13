import sys

with open('src/pages/Home.tsx', 'r') as f:
    home_content = f.read()

with open('src/pages/Contact.tsx', 'r') as f:
    contact_content = f.read()

# EXTRACT HOME MAP
home_map_start_match = "{/* Right: Map */}"
home_map_end_match = "</div>\n            \n          </div>"

home_map_start_idx = home_content.find(home_map_start_match)
home_map_end_idx = home_content.find(home_map_end_match, home_map_start_idx)

if home_map_start_idx == -1 or home_map_end_idx == -1:
    print("Could not find map in Home.tsx")
    sys.exit(1)

home_map_code = home_content[home_map_start_idx:home_map_end_idx]

# Adapt class for Contact.tsx
home_map_code_adapted = home_map_code.replace('className="lg:w-1/2 relative min-h-[400px] lg:min-h-full"', 'className="lg:col-span-6 relative min-h-[400px] lg:min-h-full rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/40"')
home_map_code_adapted = home_map_code_adapted.replace('{/* Right: Map */}', '')

# FIND CONTACT MAP
contact_map_start_match = "{/* Left Column: Studio Info & Live Map */}"
contact_map_end_match = "{/* Right Column: Sleek Inquiry Form */}"

contact_map_start_idx = contact_content.find(contact_map_start_match)
contact_map_end_idx = contact_content.find(contact_map_end_match, contact_map_start_idx)

if contact_map_start_idx == -1 or contact_map_end_idx == -1:
    print("Could not find map in Contact.tsx")
    sys.exit(1)

new_contact_map_area = "{/* Left Column: Live Map */}\n            " + home_map_code_adapted + "\n            "

contact_content = contact_content[:contact_map_start_idx] + new_contact_map_area + contact_content[contact_map_end_idx:]

with open('src/pages/Contact.tsx', 'w') as f:
    f.write(contact_content)

print("success")
