import re

with open('src/pages/Contact.tsx', 'r') as f:
    content = f.read()

# 1. Remove Online Patient Portal
to_remove = """<div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold mb-4 border border-brand-100">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Online Patient Portal
                  </div>"""

content = content.replace(to_remove, '')

# 2. Update Map
map_old = """<iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight={0} 
                    marginWidth={0} 
                    src={mapUrl}
                    title="Oxy-Dental Clinic Location Map"
                    className="w-full h-full transition-all duration-700"
                  ></iframe>"""

map_new = """<iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight={0} 
                    marginWidth={0} 
                    src="https://maps.google.com/maps?q=Oxy-Dental%20Clinic%2C%20Council%20Market%2C%20Bamenda%2C%20Cameroon&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                    title="Oxy-Dental Clinic Location Map"
                    className="absolute inset-0 grayscale opacity-80 contrast-100 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                  ></iframe>"""

content = content.replace(map_old, map_new)

with open('src/pages/Contact.tsx', 'w') as f:
    f.write(content)
