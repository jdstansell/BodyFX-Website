# Current site content (source of truth for the rebuild)

Captured from https://www.bodyfxmelbourne.com on 2026-12-10. This is the real
business content the new site must use. Nothing here is invented. Items marked
**CONFLICT** or **DECIDED** need, or have had, a decision from the owner.

---

## Business details

- **Name:** BodyFX Sports Recovery & Rehab (site title uses "BodyFX -- Sports Recovery & Rehab")
- **Address:** 100 SW Irwin Ave, Suite 2, Melbourne, FL 32904
  - **DECIDED (pending confirm):** use "Melbourne, FL 32904" (matches owner's email signature).
    Home page currently says "West Melbourne, Florida 32904"; contact page says "Melbourne, FL 32904".
- **Phone:** (321) 872-7270 — **DECIDED:** use this everywhere, written with parentheses.
  The StemWave page currently says "321-616-8005"; replace it.
- **Fax:** (321) 306-2865
- **Email:** contactbodyfx@gmail.com
- **Map pin:** lat 28.076466, long -80.641029
- **Directions:** https://www.google.com/maps/dir/?api=1&destination=100+SW+Irwin+Ave+Suite+2+West+Melbourne+FL+32904
- **Hours:**
  | Day | Hours |
  |---|---|
  | Monday | 7:00 am – 6:30 pm |
  | Tuesday | 7:00 am – 6:30 pm |
  | Wednesday | 7:00 am – 6:30 pm |
  | Thursday | 7:00 am – 6:30 pm |
  | Friday | 7:00 am – 5:00 pm |
  | Saturday | 8:30 am – 12:30 pm |
  | Sunday | Closed |
- **Insurance/payment:** Not in network with any insurance plans; HSA/FSA cards accepted.
- **Licenses:** Massage Therapist License #MA98026; Massage Establishment License #MM46614
- **Social:** https://www.instagram.com/bodyfxmelbourne/ · https://www.facebook.com/bodyfxmelbourne
- **Other domain:** bodyfxfl.com (DirectNIC) forwards to www.bodyfxmelbourne.com; used in the email signature.

## Booking links (Jane)

- Main booking / service price list: https://bodyfxmelbourne.janeapp.com/
- Gift cards: https://bodyfxmelbourne.janeapp.com/online_gift_cards/new (current site links it over http — use https)
- StemWave $49 first session: https://bodyfxmelbourne.janeapp.com/#/stemwave-shockwave-therapy
- Per staff member: see Staff below.
- TODO: pull per-service (discipline/treatment) links from the Jane site during the build.

## Images on the current site (Square Online CDN)

Base: `https://ec713c3f7d6fc006af0e.cdn6.editmysite.com/uploads/b/ec713c3f7d6fc006af0e385fe790e57c80029f25e329686e215bfc37ad765eda/`

- Logo: `BodyFX_Logo_LockUp_NoWebsite%20%281%29_1687211075.png` (red ring, white lettering, for dark backgrounds)
- Home: `private%20room_1724857414.jpg`, `IMG_7507_1793281628.JPG`, `BDFX%209_1689853388.jpg`, `IMG_7511_1793281627.JPG`, `IMG_7509_1793281626.JPG`
- Services page: `exam_1790184126.jpg`, `gt%20pic_1604180442.jpg` (Graston), `cupping%20pic_1604180754.jpg`
- Staff: `brett%20headshot_1781547110.jpeg`, `courtney%20headshot_1781547141.jpg`, `kirstie%20headshot_1782394505.jpeg`
- Nutrition: `gifted_1709224765.jpeg`
- Open Graph: https://www.bodyfxmelbourne.com/uploads/b/be553dd0-1ba4-11eb-8d32-37fcb3383518/IMG_0858_NDcyMT.jpeg

**Temporary:** `stemwave-machine.jpg` (StemWave page) is cropped from `media/Stemwave-machine.png`, which appears to come from another clinic's site. Replace with an official StemWave marketing image.

**Missing:** photos for massage, hand therapy/splinting, shockwave, sports performance;
headshots for Chris, Alexis, Lauren, Leigh.

---

## Home page

**Title:** Physical Therapy | Sports Recovery & Performance | Shockwave Therapy | BodyFX -- Sports Recovery & Rehab
**Meta description:** Physical Therapy - Sports Recovery & Performance - Shockwave Therapy - Massage Therapy - Dry Needling - Hand Therapy

**Intro:**
An integrated multidisciplinary practice dedicated to optimizing your performance and helping unlock your full potential. We offer physical therapy & functional bodywork techniques, sports performance sessions, occupational & hand therapy, massage therapy & lymphatic drainage, and shockwave therapy services.

**Personalized Approach:**
Our qualified providers will work individually with clients by using specialized hands-on techniques and movement correction exercises in order to optimize performance, enhance recovery, and prevent injury. Our setting is not like traditional therapy clinics (every session is 1-on-1). Our care is top notch and unique to each client's specific needs. While we are not in network with any insurance plans, we do accept HSA/FSA cards.

Home page also has: Instagram feed, Google map, contact form (Square + reCAPTCHA) — none carry over to a static site as-is.

---

## Services

Service structure set by the owner (2026-12-12). Used on the home page:

1. **Physical Therapy**: Diagnostic Evaluation · Manual Therapy/Bodywork (Graston Technique, Cupping Therapy) · Dry Needling · Shockwave/StemWave Therapy · Corrective Exercises
2. **Performance**: Movement Assessment · Performance/Training Sessions · Individualized Training Plans & Exercises · Nutrition Coaching (Gifted HQ)
3. **Occupational Therapy**: Hand Therapy · Custom Splinting
4. **Massage Therapy**: Therapeutic/Deep Tissue Massage · Lymphatic Drainage Massage

Still needs owner-approved text (none on the current site): Corrective Exercises,
Individualized Training Plans & Exercises, Therapeutic/Deep Tissue Massage, Lymphatic Drainage Massage,
Movement Assessment.

**CONFLICT:** Kinesiotaping is on the current services page but not in the new list.
**CONFLICT:** "Movement Assessment" has no existing copy; nearest is "Sports Performance Assessment" (home page) below.

### Diagnostic Evaluation
A comprehensive clinical assessment of your symptoms, strength, range of motion, and functional limitations. Your DPT will identify the factors contributing to your condition and diagnosis.

### Graston Technique
Graston Technique is an evidence-based form of instrument-assisted soft tissue mobilization that enables clinicians to effectively and efficiently address soft tissue lesions and fascial restrictions that leads to restoration of pain-free movement and function.
(Links to https://www.grastontechnique.com/)

### Cupping Therapy
Myofascial decompression, or cupping technique, is a form of alternative therapy that is designed to manipulate soft tissues to promote blood flow to an affected area to allow healing.

### Dry Needling
Dry needling is the process in which a small monofilament needle penetrates the skin and treats underlying trigger points. It treats muscle tissue, and its goal is to reduce pain, release trigger points, and restore normal function. Dry needling can be used for a wide variety of musculoskeletal issues.

### Kinesiotaping (services page only)
Kinesiology taping involves applying specialized elastic tape to the skin to relieve pain, reduce swelling, and support muscles and joints without restricting your range of motion.

### Sports Performance Assessment (home page)
This performance-focused session assess movement quality, mobility, strength, stability, balance, power, and other performance characteristics. You'll receive individualized feedback and exercise recommendations designed to improve movement efficiency and athletic performance.

### Sports Performance Sessions (services page)
This performance-focused training session focuses on movement quality, mobility, strength, stability, balance, power, and other performance characteristics. Can be tailored to each individual's specific sport.

### Massage Therapy
Massage therapy involves manipulating the body's soft tissues, such as muscles, tendons, and ligaments, using various techniques like kneading, rubbing, and pressing. It's designed to promote relaxation, reduce stress, alleviate pain, and enhance overall well-being.
(Massage Therapist License #MA98026) (Massage Establishment License #MM46614)

### Occupational/Hand Therapy
Hand therapy, performed by a Hand Therapist, is a specialized form of rehabilitation focused on treating conditions affecting the hands, wrists, and upper extremities. It involves therapeutic exercises, manual therapy, splinting, and education to restore function, reduce pain, and improve strength and dexterity.

### Custom Upper Extremity Splinting
Custom splinting offers the ability to place a joint in the optimal position for healing based on the injury and the individual's anatomy. Custom thermoplastic splints can be remolded as needed in order to increase range or improve fit as swelling decreases.

---

## StemWave Shockwave Therapy page

**Title:** StemWave Shockwave Therapy | BodyFX -- Sports Recovery & Rehab
**Meta description:** StemWave is regenerative technology is designed to treat musculoskeletal conditions by increasing blood flow & promoting healing.

StemWave Therapy — Relief that moves you.
CTA: BOOK $49 FIRST SESSION NOW! → https://bodyfxmelbourne.janeapp.com/#/stemwave-shockwave-therapy

**Shockwave Therapy: What is it?** — Powerful Acoustic Waves to Relieve Aches and Pains
StemWave is a regenerative medicine technique that utilizes harmless, yet powerful acoustic waves to activate your body's natural healing mechanisms. This technology is designed to help patients with musculoskeletal conditions by increasing blood flow, reducing inflammation and promoting a stem cell response. As a safe non-invasive option, it doesn't require any downtime and has minimal or no side-effects.

- FDA listed
- Safe & effective
- Fast & efficient treatments
- Affordable treatment option

**Common Treatment Areas**
StemWave's versatility makes it a great option for a wide-variety of patients and conditions. And has shown to be an effective alternative to surgery, injections or medications.
- Neck & Back Conditions
- Upper Extremities (Shoulder, Elbow, Wrist)
- Lower Extremities (Knee, Ankle, Foot)
- Soft Tissue Injuries (Muscles, Tendons, Ligaments)

**What Are the Benefits of StemWave Technology?**
StemWave is a non-invasive, drug-free treatment for pain and inflammation, and offers patients results without surgery, medication, or major side effects. Treatments take less than 10 minutes and are offered at an affordable price that is more cost-effective than surgery or injections.
- Improves circulation
- Decreases inflammation
- Promotes natural healing
- Alleviates/relieves aches and pains
- 5-10 minute treatment times
- Non-invasive & drug-free

**What to Expect**
Depending on the diagnosis or treatment area, each visit averages around 10-15 minutes. At the time of the treatment a gel is applied to the surface of the area. The StemWave applicator is applied to the treatment area delivering focused shock waves. This treatment is non-invasive and does not require anesthesia or numbing creams.

Care plans commonly range between 6-10 sessions. Patients typically experience significant improvement after 3-4 treatments, however, we can sometimes see a noticeable improvement after the first treatment. Subsequent treatments that follow will offer continual, progressive improvement and sustained results.

**Schedule your StemWave consultation now!**
Do you want more pain relief? Do you want to help improve your quality of life? Schedule an appointment with us today to take the first step towards living a life free of pain. Schedule an appointment with us today by calling (321) 872-7270 or book online through the link below.
(Phone corrected from 321-616-8005 per owner.)

Services-page teaser: "Now Offering StemWave Shockwave Therapy!" — same paragraph, ending "...it doesn't require any downtime and has minimal or no side-effects."

---

## Nutrition Partnership page

**Title:** Nutrition Partnership | Gifted Performance | Melbourne, FL | BodyFX -- Sports Recovery & Rehab
**Meta description:** BodyFX works with Gifted Performance for Nutrition Coaching. Sign up today and let our team help you reach your full potential.

BodyFX is excited to work with Gifted Performance for Nutrition Coaching Services.
Their team of expert coaches have guided over 3,000 clients to help them reach their health & fitness goals via comprehensive meal planning and macro tracking. Sign up today and let our team help you reach your full potential.
LEARN MORE → https://www.giftedperformance.com/bodyfx/

Owner suggestion: fold this into the Sports Performance page.

---

## Staff page

**Title:** Staff | BodyFX -- Sports Recovery & Rehab
**Meta description:** Doctor of Physical Therapy - Certified Strength & Conditioning Specialist - Hand Therapist - Massage Therapist

### Brett Steininger, DPT, PT, Orthopedic Manual Therapy Specialist (Owner)
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/019ee045-dc6c-7f44-9a00-dea1e89d0c30
Brett is a physical therapist with over 13 years experience working in outpatient orthopedics with a wide variety of clients. His focus is hands-on, patient centered manual therapy driven treatments. His passion for his works stems from growing up on the Space Coast playing soccer, golfing, and living an active lifestyle. His goal is to empower clients to move with less pain and to achieve optimal performance.
Credentials (home page): Doctorate of Physical Therapy · B.S. Health Science · Orthopedic Manual Therapy Specialist

### Courtney Stansell, PTA, Graston Technique Specialist (Owner)
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/019ee01a-9b7a-73e6-bb07-54ee9448b6b0
Courtney is a Physical Therapist Assistant with over 11 years experience working in an orthopedic setting treating a variety of people with musculoskeletal conditions. Her main focus is on manual techniques for improved mobility and improving dysfunction through corrective exercises. Her passion for CrossFit drove her to starting this business in order to advocate to the active fitness population the importance of routine treatments in order to maintain longevity in their sport.
**CONFLICT:** home page version says "drove her to advocate to…" (no "starting this business in order to").
Credentials (home page): A.S. Physical Therapist Assistant · B.S. Human Biology · Graston Technique Specialist · KinesioTape Practitioner · CrossFit Level 2 Trainer

### Kirstie Dalton, MS, OTR/L, Hand Therapist
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/019ee067-4504-71b7-9265-60fb0e8e9245
Kirstie is an Occupational Therapist who graduated with her MS degree in 2015. She has since specialized in hand therapy and custom splinting with work experience at the renowned TriHealth Hand Surgery Specialists in Cincinnati OH before moving to Florida in 2020. Kirstie also specializes in pediatric ortho care along with hypermobility spectrum disorders. Kirstie enjoys CrossFit and is passionate about healthy participation in sports and activities across the lifespan.

### Chris Boldrin, PTA, CSCS
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/16
Christopher Boldrin is a licensed Physical Therapist Assistant and Certified Strength and Conditioning Specialist through the NSCA with nearly a decade of experience in physical therapy, strength and conditioning, and sports performance. He has worked with professional athletes from the NFL, NBA, MLB, and NHL, as well as collegiate athletes across a wide variety of sports and positions. While he has extensive experience with high-level athletes, Christopher believes these principles are valuable for everyone, from competitive athletes to active adults simply looking to move better, feel better, and stay active. Whether recovering from an injury, returning to sport, pursuing a fitness goal, or simply wanting to move better, Christopher is passionate about helping people become stronger, more confident, and more capable for the long term.

**Bio drafts (2026-12-24):**

*Current, as on staff.html (the owner removed the "Whether recovering from an injury…" sentence):*

> Christopher Boldrin is a licensed Physical Therapist Assistant and Certified Strength and Conditioning Specialist through the NSCA with nearly a decade of experience in physical therapy, strength and conditioning, and sports performance. He has worked with professional athletes from the NFL, NBA, MLB, and NHL, as well as collegiate athletes across a wide variety of sports and positions.
>
> While he has extensive experience with high-level athletes, Christopher believes these principles are valuable for everyone, from competitive athletes to active adults simply looking to move better, feel better, and stay active.

*Suggested condensed version (~60 words, same facts, nothing added). CHOSEN 2026-12-24, with "the same approach to everyone" changed to "the same techniques for diverse needs"; now on staff.html:*

> Chris is a licensed Physical Therapist Assistant and NSCA Certified Strength and Conditioning Specialist with nearly a decade of experience in physical therapy, strength and conditioning, and sports performance. He has worked with NFL, NBA, MLB, and NHL athletes and collegiate athletes across many sports, and brings the same approach to everyone, from competitive athletes to active adults who want to move better, feel better, and stay active.

*Shorter option (~35 words):*

> Chris is a licensed PTA and NSCA Certified Strength and Conditioning Specialist with nearly a decade in physical therapy and sports performance. He has trained NFL, NBA, MLB, NHL, and collegiate athletes, and helps everyone move better and stay active.

### Alexis Yearby, LMT, CLT (MA98026)
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/019ee12e-c809-7c93-9edb-be516f58722d
Alexis is a licensed massage therapist with extensive background and knowledge in the human body. "I'm passionate about therapeutic touch and believe massage therapy is a necessity, not a luxury. I tailor each session to individual needs, providing effective manual tissue manipulation for your specific goals. Driven by a passion for empowering others to achieve their full potential, I began as an Army OTA which led me to pursue further education, culminating in a BS degree in exercise and sports science and massage therapy certification. I am thrilled to be working towards becoming a certified health and wellness coach, where I can further utilize my diverse skills to make a profound impact on the lives of individuals and communities. My current specialties include medical massage, cupping, hot stone therapy, taping, lymphatic drainage, and relaxation massage. I look forward to the opportunity to work with you!"

### Lauren Bogan, DPT, CF-L1, CDT
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/019ee1d0-6386-7fdd-83cf-f5219f6cbe9d
Dr. Lauren Bogan, DPT, CF-L1, CDT has the knowledge and expertise gained from successfully helping clients restore their strength and regain their independence from various ailments. From severe cases involving stroke patients who couldn't stand but now can walk, to busy professionals looking to improve their lifestyle and address old injuries, she is committed to providing professional care that extends beyond the limitations of physical therapy facilities or fitness gyms.

### Leigh Pauley, DC, Dry Needling Certified
Book: https://bodyfxmelbourne.janeapp.com/#/staff_member/019ee13b-2467-7b60-8d6d-541cccc5a211
Dr. Leigh Pauley grew up in Melbourne, FL. She graduated with her bachelor's degree in Food Science and Human Nutrition from the University of Florida. She earned her Doctorate of Chiropractic and Masters in Sport Health Science from Life University in Marietta, GA. Dr. Pauley is a Certified Chiropractic Sports Practitioner, a Certified Chiropractic Extremity Practitioner, and certified in acupuncture.

---

## FAQs / Contact Us page

**Title:** Contact Us | Physical Therapy | Melbourne, FL | BodyFX -- Sports Recovery & Rehab

**Q: Why don't you accept insurance?**
A: We choose to operate out-of-network with insurance so we can provide the highest quality, one-on-one care without the restrictions, limitations, or rushed appointments that often come with insurance-based clinics. This allows us to focus entirely on your needs, not what insurance companies will reimburse.

**Q: Can I still use my insurance for reimbursement?**
A: Yes! Many of our patients submit their receipts (called "superbills") to their insurance company for partial reimbursement, especially if they have out-of-network benefits. We're happy to supply you with the superbill required for that process.

**Q: Is this more expensive than going in-network?**
A: Not necessarily. In many cases, patients end up saving money by needing fewer visits. Our care is more personalized and efficient—so instead of going 2–3 times a week for months, you might only need to come once a week or less for faster results.

**Q: What are the benefits of paying out-of-pocket?**
A: You get direct access to your therapist, longer one-on-one sessions, and a customized plan of care. There's no red tape, no rushed appointments, and no surprise bills.

**Q: How is your treatment different from an in-network clinic?**
A: In-network clinics often rely on high patient volume, meaning you may spend time with aides or share your session with other patients. We focus 100% on you every session, which means better outcomes in fewer visits.

**Q: Do you offer packages or payment plans?**
A: Yes! We offer several package options at a discounted rate.

**Q: Can I use my HSA or FSA?**
A: Absolutely. Our services are eligible for payment through Health Savings Accounts (HSA) or Flexible Spending Accounts (FSA), which is a great way to use pre-tax dollars for your care.

**Q: What types of conditions do you treat?**
A: We help with a wide range of orthopedic and sports-related issues—everything from post-surgical rehab to chronic pain, sports injuries, mobility issues, and injury prevention.

Contact block: BodyFX Sports Recovery & Rehab · 100 SW Irwin Ave Suite 2 · Melbourne, FL 32904 · (ph) 321-872-7270 · (fax) 321-306-2865 · contactbodyfx@gmail.com · CALL NOW · EMAIL NOW

---

## Hidden shop pages (in sitemap, not in menu — all empty)

- /shop/recovery/QBHLXZHKTC4FRTRSAX7P6GQW
- /shop/functional-bodyworkpt-treatments/T5O6HXJI7KC7YSN25VIFZ7P5
- /shop/massage-therapy/6QPCIJENGPAM5ARUU5JTMD2V
- /shop/othand-therapysplinting-treatments/NV4NKHB2SEIFEBROQE33VTRW
- /shop/dry-needlingacupuncture/6GKABEYO3DG57WLIV6WRU2H2
- /shop/shockwave-therapy/UUP3HQ7F37GYRYSVO6RFQRHF

All say "Items aren't available for sale yet on this page." → redirect to home.
