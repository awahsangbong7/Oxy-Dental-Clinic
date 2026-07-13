import re

with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

# 1. Update Map
map_old = """<iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d15891.802377317208!2d10.1580170173645!3d5.955434720921808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105f1604a8e332ab%3A0xc6c4c5fbc5f9ec8c!2sOXY-DENTAL%20CLINIC!5e0!3m2!1sen!2scm!4v1716301321482!5m2!1sen!2scm" 
                width="100%" 
                height="100%" 
                style={{ border: 0, position: 'absolute', inset: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 contrast-100 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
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

# 2. Update OXY-DENTAL CLINIC Services
services_old = """<h4 className="text-brand-300 font-medium tracking-[0.2em] uppercase text-sm md:text-base">OXY-DENTAL CLINIC Services</h4>"""
services_new = """<h4 className="text-brand-300 font-light tracking-[0.2em] uppercase text-sm md:text-base">OXY-DENTAL CLINIC SERVICES</h4>"""

content = content.replace(services_old, services_new)

with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)
