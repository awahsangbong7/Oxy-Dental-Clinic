import re

with open('src/pages/Home.tsx', 'r') as f:
    home_content = f.read()

with open('src/pages/Contact.tsx', 'r') as f:
    contact_content = f.read()

# 1. ADD STATE TO HOME.TSX
state_to_add = """  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    reason: "I'm a new patient seeking an appointment",
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };
"""

# Insert state below `const [playVideo, setPlayVideo] = useState(false);`
home_content = home_content.replace(
    "const [playVideo, setPlayVideo] = useState(false);",
    "const [playVideo, setPlayVideo] = useState(false);\n" + state_to_add
)


# 2. EXTRACT FORM FROM CONTACT.TSX
# Find form inside Contact.tsx
form_start_match = "                {formSubmitted ? ("
form_end_match = "                )}              </motion.div>"

# Wait, let's just do it with python string manipulation
import sys

form_start_idx = contact_content.find(form_start_match)
if form_start_idx == -1:
    print("Could not find form start in Contact.tsx")
    sys.exit(1)

form_end_idx = contact_content.find(form_end_match, form_start_idx)
if form_end_idx == -1:
    print("Could not find form end in Contact.tsx")
    sys.exit(1)

form_code = contact_content[form_start_idx:form_end_idx + len("                )}")]
# Adjust indent
# In Contact.tsx it's 16 spaces, in Home.tsx we need to see what we are replacing.
# In Home.tsx, it's:
# <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Get in Touch</h2>
# <p className="text-slate-500 mb-8 font-light">Fill out the form below or call us to book your consultation.</p>
# <form ... </form>

home_form_start_match = """<h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Get in Touch</h2>
              <p className="text-slate-500 mb-8 font-light">Fill out the form below or call us to book your consultation.</p>"""

home_form_end_match = """</button>
              </form>"""

home_form_start_idx = home_content.find(home_form_start_match)
home_form_end_idx = home_content.find(home_form_end_match, home_form_start_idx) + len(home_form_end_match)

# Clean up indentations
# Let's adjust the form_code to have the right indentation for Home.tsx (it's 14 spaces for the <form> inside Left)
# Let's just use raw form_code, the spacing might be slightly off but react doesn't care.

new_home_form_area = home_form_start_match + "\n\n" + form_code

home_content = home_content[:home_form_start_idx] + new_home_form_area + home_content[home_form_end_idx:]


# 3. UPDATE CONTACT MAP
# The user wants "the same way you displayed the map in the home page do same in the contact page"
# This means taking the full map container from Home.tsx and putting it in Contact.tsx.

home_map_start_match = "{/* Right: Map */}"
home_map_end_match = "</div>\n            \n          </div>"

home_map_start_idx = home_content.find(home_map_start_match)
home_map_end_idx = home_content.find(home_map_end_match, home_map_start_idx)

home_map_code = home_content[home_map_start_idx:home_map_end_idx]

contact_map_start_match = "{/* Map Card */}"
contact_map_end_match = "{/* Right Column: Sleek Inquiry Form */}"

contact_map_start_idx = contact_content.find(contact_map_start_match)
contact_map_end_idx = contact_content.find(contact_map_end_match, contact_map_start_idx)

# We will replace the whole Left Column of Contact.tsx with the map code from Home.tsx. 
# But wait, Contact.tsx has `lg:col-span-6` for the left column. Home.tsx has `lg:w-1/2`.
# Let's carefully modify the map structure to fit Contact.tsx.

home_map_code_adapted = home_map_code.replace('className="lg:w-1/2 relative min-h-[400px] lg:min-h-full"', 'className="lg:col-span-6 relative min-h-[400px] lg:min-h-full rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/40"')

# wait, in home_map_code, we have absolute elements. The wrapping div must be relative.
# "lg:col-span-6 relative min-h-[400px] lg:min-h-full rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/40" should work perfectly.

new_contact_map_area = "{/* Left Column: Live Map */}\n            " + home_map_code_adapted + "\n            "

contact_content = contact_content[:contact_map_start_idx] + new_contact_map_area + contact_content[contact_map_end_idx:]

with open('src/pages/Home.tsx', 'w') as f:
    f.write(home_content)

with open('src/pages/Contact.tsx', 'w') as f:
    f.write(contact_content)

print("success")
