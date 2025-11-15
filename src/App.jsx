import React, { useState, useEffect } from 'react';
import { X, GraduationCap, Building, Users, TrendingUp, MapPin, Phone, Mail, Download, ChevronDown, Check } from 'lucide-react';

// University Data
const universityData = {
  lpu: {
    name: "Lovely Professional University",
    shortName: "LPU",
    location: "Phagwara, Punjab",
    tagline: "Where Innovation Meets Excellence",
    hero: {
      title: "Shape Your Future at India's Largest University",
      subtitle: "200+ Programs | 30,000+ Students | 700+ Recruiters"
    },
    overview: "LPU is India's largest private university with state-of-the-art infrastructure, world-class faculty, and exceptional placement records. The university offers diverse programs across engineering, management, design, and more.",
    highlights: [
      "700+ Top Recruiters including Google, Microsoft, Amazon",
      "₹64 LPA Highest Package 2024",
      "200+ Study Programs",
      "50+ International Collaborations"
    ],
    facilities: [
      { icon: "🏢", title: "Smart Classrooms", desc: "AI-enabled learning spaces" },
      { icon: "🔬", title: "Research Labs", desc: "Advanced R&D facilities" },
      { icon: "🏋️", title: "Sports Complex", desc: "Olympic-size infrastructure" },
      { icon: "📚", title: "Digital Library", desc: "1M+ books & e-resources" }
    ],
    placements: {
      highest: "₹64 LPA",
      average: "₹7.5 LPA",
      companies: 700,
      studentsPlaced: "95%"
    },
    courses: [
      { name: "B.Tech", duration: "4 years", fee: "₹1.6-2.8L/year" },
      { name: "MBA", duration: "2 years", fee: "₹3.5-5L/year" },
      { name: "BBA", duration: "3 years", fee: "₹1.8-2.5L/year" },
      { name: "M.Tech", duration: "2 years", fee: "₹1.8-2.2L/year" }
    ]
  },
  thapar: {
    name: "Thapar Institute of Engineering & Technology",
    shortName: "Thapar",
    location: "Patiala, Punjab",
    tagline: "Legacy of Excellence Since 1956",
    hero: {
      title: "Join the Elite Engineering Institute",
      subtitle: "Ranked Among Top 25 Engineering Colleges in India"
    },
    overview: "Thapar Institute is a premier engineering institution known for its rigorous academic programs, cutting-edge research, and outstanding placement records. With a legacy spanning 65+ years, Thapar has produced industry leaders and innovators.",
    highlights: [
      "₹43 LPA Average Package for Top 10%",
      "NAAC A+ Grade Accreditation",
      "500+ Industry Partnerships",
      "90% International Faculty"
    ],
    facilities: [
      { icon: "🤖", title: "AI & Robotics Lab", desc: "Industry 4.0 ready" },
      { icon: "💼", title: "Incubation Center", desc: "Startup ecosystem" },
      { icon: "🏨", title: "Premium Hostels", desc: "AC rooms with Wi-Fi" },
      { icon: "🎓", title: "Skill Development", desc: "Industry certifications" }
    ],
    placements: {
      highest: "₹43 LPA",
      average: "₹10.5 LPA",
      companies: 350,
      studentsPlaced: "92%"
    },
    courses: [
      { name: "B.E.", duration: "4 years", fee: "₹3.5-4.2L/year" },
      { name: "M.Tech", duration: "2 years", fee: "₹2.8-3.5L/year" },
      { name: "MBA", duration: "2 years", fee: "₹4.5-5.5L/year" },
      { name: "B.Sc", duration: "3 years", fee: "₹2.2-2.8L/year" }
    ]
  }
};

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const intakeYears = ["2025", "2026", "2027"];

// Components
const Modal = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50" onClick={onClose}>
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h3 className="text-xl font-bold">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const LeadForm = ({ university, onSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    courseInterested: '',
    intakeYear: '',
    consent: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const courses = university === 'lpu' 
    ? ['B.Tech', 'MBA', 'BBA', 'M.Tech', 'B.Des', 'BCA']
    : ['B.E.', 'M.Tech', 'MBA', 'B.Sc', 'M.Sc', 'Ph.D'];

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email required';
    if (!formData.phone.match(/^[6-9]\d{9}$/)) newErrors.phone = 'Valid 10-digit Indian number required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.courseInterested) newErrors.courseInterested = 'Course is required';
    if (!formData.intakeYear) newErrors.intakeYear = 'Intake year is required';
    if (!formData.consent) newErrors.consent = 'Consent is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // IMPORTANT: Replace this URL with your actual Pipedream endpoint URL
      const response = await fetch('https://eo0vhhi89ugy8a4.m.pipedream.net', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          university,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Thank you! We will contact you soon.' });
        setFormData({
          fullName: '', email: '', phone: '', state: '',
          courseInterested: '', intakeYear: '', consent: false
        });
        if (onSuccess) onSuccess();
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to submit. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <input
          type="text"
          placeholder="Full Name *"
          value={formData.fullName}
          onChange={e => setFormData({...formData, fullName: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
      </div>

      <div>
        <input
          type="email"
          placeholder="Email Address *"
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <input
          type="tel"
          placeholder="Phone Number (10 digits) *"
          value={formData.phone}
          onChange={e => setFormData({...formData, phone: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      <div>
        <select
          value={formData.state}
          onChange={e => setFormData({...formData, state: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Select State *</option>
          {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
        </select>
        {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
      </div>

      <div>
        <select
          value={formData.courseInterested}
          onChange={e => setFormData({...formData, courseInterested: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Course Interested *</option>
          {courses.map(course => <option key={course} value={course}>{course}</option>)}
        </select>
        {errors.courseInterested && <p className="text-red-500 text-sm mt-1">{errors.courseInterested}</p>}
      </div>

      <div>
        <select
          value={formData.intakeYear}
          onChange={e => setFormData({...formData, intakeYear: e.target.value})}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Intake Year *</option>
          {intakeYears.map(year => <option key={year} value={year}>{year}</option>)}
        </select>
        {errors.intakeYear && <p className="text-red-500 text-sm mt-1">{errors.intakeYear}</p>}
      </div>

      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id="consent"
          checked={formData.consent}
          onChange={e => setFormData({...formData, consent: e.target.checked})}
          className="mt-1"
        />
        <label htmlFor="consent" className="text-sm text-gray-600">
          I agree to receive information about courses and offers via email, SMS, and WhatsApp *
        </label>
      </div>
      {errors.consent && <p className="text-red-500 text-sm">{errors.consent}</p>}

      {message.text && (
        <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Application'}
      </button>
    </div>
  );
};

const UniversityPage = ({ universityKey }) => {
  const data = universityData[universityKey];
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const handleDownloadBrochure = () => {
    alert('Brochure download initiated! In production, this would download a PDF file.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">{data.shortName}</h1>
            <p className="text-sm text-gray-600">{data.location}</p>
          </div>
          <button
            onClick={() => setShowFormModal(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Apply Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-lg mb-2 opacity-90">{data.tagline}</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">{data.hero.title}</h2>
            <p className="text-xl mb-8 opacity-90">{data.hero.subtitle}</p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setShowFeeModal(true)}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition"
              >
                Check Course-wise Fees
              </button>
              <button
                onClick={handleDownloadBrochure}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition flex items-center gap-2"
              >
                <Download size={20} />
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-8 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{data.placements.highest}</div>
              <div className="text-sm text-gray-600">Highest Package</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{data.placements.average}</div>
              <div className="text-sm text-gray-600">Average Package</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600">{data.placements.companies}+</div>
              <div className="text-sm text-gray-600">Top Recruiters</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{data.placements.studentsPlaced}</div>
              <div className="text-sm text-gray-600">Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="flex overflow-x-auto border-b">
            {['overview', 'placements', 'facilities', 'courses'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-semibold capitalize whitespace-nowrap ${
                  activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">About {data.name}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">{data.overview}</p>
                <h4 className="text-xl font-semibold mb-3">Why Choose {data.shortName}?</h4>
                <ul className="space-y-2">
                  {data.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="text-green-500 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'placements' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Placement Excellence</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg">
                    <TrendingUp className="text-blue-600 mb-2" size={32} />
                    <h4 className="font-semibold text-lg mb-2">Top Recruiters</h4>
                    <p className="text-gray-700">Google, Microsoft, Amazon, Deloitte, TCS, Infosys, Wipro, Cognizant, and 300+ more</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
                    <Users className="text-green-600 mb-2" size={32} />
                    <h4 className="font-semibold text-lg mb-2">Success Rate</h4>
                    <p className="text-gray-700">{data.placements.studentsPlaced} of students placed with average package of {data.placements.average}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowFormModal(true)}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Register for Campus Placement
                </button>
              </div>
            )}

            {activeTab === 'facilities' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">World-Class Facilities</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {data.facilities.map((facility, idx) => (
                    <div key={idx} className="border rounded-lg p-4 hover:shadow-md transition">
                      <div className="text-4xl mb-2">{facility.icon}</div>
                      <h4 className="font-semibold text-lg mb-1">{facility.title}</h4>
                      <p className="text-gray-600">{facility.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Popular Programs</h3>
                <div className="space-y-4">
                  {data.courses.map((course, idx) => (
                    <div key={idx} className="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition">
                      <div>
                        <h4 className="font-semibold text-lg">{course.name}</h4>
                        <p className="text-gray-600">Duration: {course.duration}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-blue-600 font-semibold">{course.fee}</div>
                        <button
                          onClick={() => setShowFormModal(true)}
                          className="text-sm text-purple-600 hover:underline mt-1"
                        >
                          Apply Now →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h3>
          <p className="text-xl mb-8 opacity-90">Join thousands of successful alumni</p>
          <button
            onClick={() => setShowFormModal(true)}
            className="bg-white text-purple-600 px-10 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition"
          >
            Apply Now for 2025-26
          </button>
        </div>
      </section>

      {/* Fee Modal */}
      <Modal isOpen={showFeeModal} onClose={() => setShowFeeModal(false)} title="Course-wise Fee Structure">
        <div className="space-y-4">
          {data.courses.map((course, idx) => (
            <div key={idx} className="border-b pb-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-lg">{course.name}</h4>
                  <p className="text-gray-600">Duration: {course.duration}</p>
                </div>
                <div className="text-right">
                  <div className="text-blue-600 font-bold text-xl">{course.fee}</div>
                  <div className="text-sm text-gray-500">Per year</div>
                </div>
              </div>
            </div>
          ))}
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              💡 Scholarships available up to 100% based on merit and entrance exam scores
            </p>
          </div>
          <button
            onClick={() => {
              setShowFeeModal(false);
              setShowFormModal(true);
            }}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Apply Now
          </button>
        </div>
      </Modal>

      {/* Application Form Modal */}
      <Modal isOpen={showFormModal} onClose={() => setShowFormModal(false)} title={`Apply to ${data.name}`}>
        <LeadForm university={universityKey} onSuccess={() => {
          setTimeout(() => setShowFormModal(false), 2000);
        }} />
      </Modal>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h4 className="font-bold text-xl mb-2">{data.name}</h4>
          <p className="text-gray-400 mb-4">{data.location}</p>
          <div className="flex justify-center gap-6 text-gray-400">
            <span className="flex items-center gap-2"><Mail size={16} /> info@{universityKey}.edu</span>
            <span className="flex items-center gap-2"><Phone size={16} /> 1800-XXX-XXXX</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Main App
export default function App() {
  const [selectedUniversity, setSelectedUniversity] = useState('lpu');

  return (
    <div>
      {/* University Selector */}
      <div className="fixed top-4 right-4 z-50">
        <select
          value={selectedUniversity}
          onChange={(e) => setSelectedUniversity(e.target.value)}
          className="bg-white border-2 border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-semibold shadow-lg cursor-pointer"
        >
          <option value="lpu">LPU</option>
          <option value="thapar">Thapar University</option>
        </select>
      </div>

      <UniversityPage key={selectedUniversity} universityKey={selectedUniversity} />
    </div>
  );
}