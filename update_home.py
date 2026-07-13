import sys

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

if "setFormSubmitted" not in home_content:
    home_content = home_content.replace(
        "const [playVideo, setPlayVideo] = useState(false);",
        "const [playVideo, setPlayVideo] = useState(false);\n" + state_to_add
    )


# 2. EXTRACT FORM FROM CONTACT.TSX
form_start_match = "                {formSubmitted ? ("
form_end_match = "                  </form>\n                )}"

form_start_idx = contact_content.find(form_start_match)
if form_start_idx == -1:
    print("Could not find form start in Contact.tsx")
    sys.exit(1)

form_end_idx = contact_content.find(form_end_match, form_start_idx)
if form_end_idx == -1:
    print("Could not find form end in Contact.tsx")
    sys.exit(1)

form_code = contact_content[form_start_idx:form_end_idx + len(form_end_match)]

# In Home.tsx, we need to replace the form.
home_form_start_match = """<h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Get in Touch</h2>
              <p className="text-slate-500 mb-8 font-light">Fill out the form below or call us to book your consultation.</p>"""

home_form_end_match = """</button>
              </form>"""

home_form_start_idx = home_content.find(home_form_start_match)
home_form_end_idx = home_content.find(home_form_end_match, home_form_start_idx) + len(home_form_end_match)

if home_form_start_idx != -1 and home_form_end_idx != -1:
    new_home_form_area = home_form_start_match + "\n\n" + form_code
    home_content = home_content[:home_form_start_idx] + new_home_form_area + home_content[home_form_end_idx:]


with open('src/pages/Home.tsx', 'w') as f:
    f.write(home_content)

print("success")
