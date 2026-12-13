import fitz
doc = fitz.open('C:/Users/Mostafa/OneDrive/Desktop/MongoHC/TeamXX_MediTrack/report.pdf')
print('Report pages:', len(doc))
text = ''
for page in doc:
    text += page.get_text()
sections = [
    '1. Design & ERD',
    '2. SQL vs. NoSQL',
    '3. Verified Query Results',
    '4. Transactions',
    '5. Hybrid Integration',
    '6. Security & Privacy',
    '7. Bonus B1',
    '8. Lessons Learned'
]
for s in sections:
    found = s in text
    print(f'  Section "{s}": {"FOUND" if found else "MISSING"}')
# Check personal reflections
for name in ['Mostafa Nasr', 'Ahmed Ashraf', 'Anas AbdElSalam']:
    found = name in text
    print(f'  Reflection "{name}": {"FOUND" if found else "MISSING"}')