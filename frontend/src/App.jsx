import React, { useState, useEffect } from 'react'
import { Layout, Shield, Activity, FileText, Send, User, ChevronRight, AlertCircle, TrendingDown, MapPin, DollarSign, Briefcase, HeartPulse, Home, ArrowLeft, LogOut, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

// --- Components ---

const Navbar = ({ user, onLogout }) => (
  <nav className="fixed top-0 w-full z-50 glass-morphism py-4 px-8 flex justify-between items-center transition-all bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/5">
    <div className="flex items-center gap-4 group cursor-pointer">
      {/* Professional Logo Icon */}
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-la-sunset to-[#be185d] rounded-2xl flex items-center justify-center shadow-lg shadow-la-sunset/20 group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 relative overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-10 flex items-center justify-center">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          </div>
          <Shield className="text-white relative z-10 drop-shadow-md" size={26} fill="white" fillOpacity={0.2} />
        </div>
        
        {/* Subtle Indicator */}
        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-[#0f172a] rounded-lg flex items-center justify-center border-2 border-la-ocean/50 shadow-lg group-hover:scale-110 transition-transform duration-500">
          <Activity size={10} className="text-la-ocean animate-pulse" />
        </div>
      </div>
      
      {/* Refined Typography */}
      <div className="flex flex-col">
        <div className="flex items-baseline leading-none">
          <span className="text-3xl font-black font-outfit tracking-tighter text-white drop-shadow-sm">
            SURVIV
          </span>
          <span className="text-3xl font-black font-outfit tracking-tighter text-la-sunset ml-0.5 drop-shadow-[0_0_15px_rgba(253,94,83,0.4)]">
            LA
          </span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <div className="h-px w-3 bg-la-sunset/40"></div>
          <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase group-hover:text-white/60 transition-colors">
            Policy Navigator
          </span>
        </div>
      </div>
    </div>

    
    <div className="flex items-center gap-6">
      {user && (
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[9px] uppercase font-black opacity-40 tracking-wider">Active Navigator</p>
            <p className="text-sm font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">{user}</p>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-gradient-to-r hover:from-la-sunset/20 hover:to-la-ocean/20 text-white hover:text-la-sunset rounded-xl transition-all font-bold text-xs uppercase tracking-wider border border-white/10 hover:border-la-sunset/40 group shadow-lg hover:shadow-la-sunset/20"
          >
            <LogOut size={16} className="group-hover:-translate-x-0.5 transition-transform" /> 
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      )}
      {!user && (
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-la-ocean/20 to-la-palm/20 flex items-center justify-center border-2 border-la-ocean/40 shadow-lg shadow-la-ocean/30 hover:scale-110 transition-transform cursor-pointer">
          <User size={18} className="text-la-ocean" />
        </div>
      )}
    </div>
  </nav>
)

const StepIndicator = ({ currentStep }) => {
  const steps = ["Context", "Analysis", "Action"]
  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      {steps.map((step, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${idx === currentStep ? 'bg-brand-primary border-brand-primary' : 'bg-white/5 border-white/20 opacity-50'}`}>
            {idx + 1}
          </div>
          <span className={`text-xs uppercase tracking-widest font-bold ${idx === currentStep ? 'opacity-100' : 'opacity-40'}`}>{step}</span>
          {idx < steps.length - 1 && <div className="w-8 h-px bg-white/20 mx-2" />}
        </div>
      ))}
    </div>
  )
}

const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAuth = async () => {
    setLoading(true)
    setError('')
    try {
      const endpoint = isLogin ? 'login' : 'signup'
      const apiUrl = `http://127.0.0.1:8000/${endpoint}`
      console.log(`Neighbor is attempting to ${endpoint} at ${apiUrl}...`)
      
      const response = await axios.post(apiUrl, { username, password })
      
      if (isLogin) {
        onLogin(response.data.username, response.data.profile)
      } else {
        setIsLogin(true)
        alert("Welcome to the family! Registration successful. Please login now.")
      }
    } catch (err) {
      console.error("Auth snags:", err)
      const detail = err.response?.data?.detail
      if (err.response?.status === 404) {
        setError("Backend Route Not Found (404). Please ensure the backend is running and main.py is up to date.")
      } else if (detail) {
        setError(detail)
      } else {
        setError("Snag! I couldn't reach the SurvivLA server. Is it running on port 8000?")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto mt-20 glass-morphism p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-la-sunset via-la-palm to-la-ocean"></div>
      <div className="text-center mb-8 relative z-10">
        <div className="w-20 h-20 bg-la-sunset/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-la-sunset/30 shadow-[0_0_30px_rgba(253,94,83,0.3)]">
          <Shield className="text-la-sunset" size={40} />
        </div>
        <h2 className="text-4xl font-black tracking-tighter">{isLogin ? 'Welcome Back' : 'Join the Fight'}</h2>
        <p className="text-sm opacity-50 mt-2">{isLogin ? 'Log in to your LA Policy account' : 'Register for your secure policy dashboard'}</p>
      </div>

      <div className="space-y-4 relative z-10">
        <label className="block">
          <span className="text-xs uppercase font-extrabold opacity-60 ml-2 tracking-wider">Username</span>
          <input 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 mt-1 focus:border-la-sunset outline-none transition-all font-bold" 
            placeholder="Neighbor Name"
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase font-extrabold opacity-60 ml-2 tracking-wider">Password</span>
          <input 
            type="password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 mt-1 focus:border-la-sunset outline-none transition-all font-mono" 
            placeholder="••••••••"
          />
        </label>
      </div>

      {error && <div className="bg-brand-accent/10 border border-brand-accent/20 p-3 rounded-xl mt-4"><p className="text-brand-accent text-xs font-bold text-center">{error}</p></div>}

      <button 
        onClick={handleAuth}
        disabled={loading}
        className="w-full bg-la-sunset hover:bg-la-sunset/80 text-white font-black py-6 rounded-2xl mt-8 transition-all shadow-xl shadow-la-sunset/20 flex justify-center items-center gap-2 relative z-10 group"
      >
        {loading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div> : (isLogin ? 'LOGIN NOW' : 'CREATE ACCOUNT')}
        {!loading && <ChevronRight className="group-hover:translate-x-1 transition-transform" />}
      </button>

      <p className="text-center text-sm opacity-60 mt-6 relative z-10">
        {isLogin ? "New here?" : "Already a member?"} 
        <button onClick={() => setIsLogin(!isLogin)} className="text-la-sunset font-black ml-1 hover:underline decoration-2 underline-offset-4">
          {isLogin ? 'Sign Up' : 'Login'}
        </button>
      </p>
    </motion.div>
  )
}

const SelectionCard = ({ label, icon: Icon, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`p-4 rounded-xl border transition-all text-left flex items-center gap-3 w-full group ${
      selected 
        ? 'bg-la-sunset text-white border-la-sunset shadow-lg shadow-la-sunset/30 scale-[1.02]' 
        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
    }`}
  >
    {Icon && <Icon size={20} className={selected ? 'text-white' : 'text-la-sunset group-hover:scale-110 transition-transform'} />}
    <span className="font-bold text-sm">{label}</span>
  </button>
)

const Tooltip = ({ text }) => (
  <div className="group relative ml-2 inline-flex">
    <Info size={14} className="text-white/30 cursor-help hover:text-la-sunset transition-colors" />
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-brand-dark/95 border border-white/10 rounded-xl text-[10px] leading-tight text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50 backdrop-blur-xl">
      {text}
      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-brand-dark/95"></div>
    </div>
  </div>
)

const InputGroup = ({ label, icon: Icon, helpText, children }) => (
  <div className="space-y-3">
    <div className="flex items-center mb-1">
      {Icon && <Icon size={16} className="text-la-ocean mr-2" />}
      <span className="text-xs uppercase font-extrabold opacity-70 tracking-widest text-white/80">{label}</span>
      {helpText && <Tooltip text={helpText} />}
    </div>
    {children}
  </div>
)

const ProfileForm = ({ onSubmit, username, initialData }) => {
  const [formData, setFormData] = useState(initialData || {
    zip_code: '90033',
    housing_status: 'Renter',
    monthly_rent_cost: 2200,
    insurance_type: 'Medi-Cal',
    employment_type: 'Gig Economy',
    monthly_income: 3000,
    cancer_type: 'Lung Cancer',
    stage: 'Stage 3',
    requires_biomarker_testing: true,
    treatment_center_distance_miles: 15
  })

  const [errors, setErrors] = useState({})

  // Helper handling
  const setField = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }))
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }
  
  const handleChange = (e) => {
      const { name, value, type, checked } = e.target
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : (type === 'number' ? parseFloat(value) : value)
      }))
      if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
  }

  const validate = () => {
      const newErrors = {}
      
      // Zip code validation (5 digits, LA County preferred)
      if (!/^\d{5}$/.test(formData.zip_code)) {
        newErrors.zip_code = "Zip code must be exactly 5 digits"
      } else {
        // Optional: Warn if not LA County (but don't block)
        const laCountyZips = ['90001', '90002', '90003', '90004', '90005', '90006', '90007', '90008',
          '90010', '90011', '90012', '90013', '90014', '90015', '90016', '90017', '90018', '90019',
          '90020', '90021', '90022', '90023', '90024', '90025', '90026', '90027', '90028', '90029',
          '90031', '90032', '90033', '90034', '90035', '90036', '90037', '90038', '90039', '90040',
          '90041', '90042', '90043', '90044', '90045', '90046', '90047', '90048', '90049', '90056',
          '90057', '90058', '90059', '90061', '90062', '90063', '90064', '90065', '90066', '90067',
          '90068', '90069', '90071', '90077', '90089', '90094', '90095', '90210', '90211', '90212',
          '90230', '90232', '90247', '90248', '90249', '90250', '90254', '90255', '90260', '90262',
          '90265', '90266', '90270', '90272', '90274', '90275', '90277', '90278', '90280', '90290',
          '90291', '90292', '90293', '90301', '90302', '90303', '90304', '90305', '90401', '90402',
          '90403', '90404', '90405', '90501', '90502', '90503', '90504', '90505', '90601', '90602',
          '90603', '90604', '90605', '90606', '90638', '90640', '90650', '90660', '90670', '90701',
          '90703', '90704', '90706', '90710', '90712', '90713', '90715', '90716', '90717', '90723',
          '90731', '90732', '90744', '90745', '90746', '90755', '90802', '90803', '90804', '90805',
          '90806', '90807', '90808', '90810', '90813', '90814', '90815', '91001', '91006', '91007',
          '91008', '91010', '91011', '91016', '91020', '91024', '91030', '91040', '91042', '91101',
          '91103', '91104', '91105', '91106', '91107', '91108', '91201', '91202', '91203', '91204',
          '91205', '91206', '91207', '91208', '91214', '91301', '91302', '91303', '91304', '91306',
          '91307', '91311', '91316', '91324', '91325', '91326', '91330', '91331', '91335', '91340',
          '91342', '91343', '91344', '91345', '91352', '91356', '91364', '91367', '91401', '91402',
          '91403', '91405', '91406', '91411', '91423', '91436', '91501', '91502', '91504', '91505',
          '91506', '91601', '91602', '91604', '91605', '91606', '91607', '91608', '91702', '91706',
          '91722', '91723', '91724', '91731', '91732', '91733', '91740', '91741', '91744', '91745',
          '91746', '91748', '91750', '91754', '91755', '91765', '91766', '91767', '91768', '91770',
          '91773', '91775', '91776', '91780', '91789', '91790', '91791', '91792', '91801', '91803']
        
        if (!laCountyZips.includes(formData.zip_code)) {
          console.warn(`Zip code ${formData.zip_code} may not be in LA County - data may be less accurate`)
        }
      }
      
      // Rent validation (realistic ranges)
      if (formData.monthly_rent_cost < 0) {
        newErrors.monthly_rent_cost = "Cannot be negative"
      } else if (formData.monthly_rent_cost > 50000) {
        newErrors.monthly_rent_cost = "Value seems unrealistic (max $50,000)"
      }
      
      // Income validation (realistic ranges)
      if (formData.monthly_income < 0) {
        newErrors.monthly_income = "Cannot be negative"
      } else if (formData.monthly_income > 500000) {
        newErrors.monthly_income = "Value seems unrealistic (max $500,000)"
      }
      
      // Cancer type validation
      if (!formData.cancer_type || formData.cancer_type.trim().length < 2) {
        newErrors.cancer_type = "Required (minimum 2 characters)"
      } else if (!/^[a-zA-Z\s\-]+$/.test(formData.cancer_type)) {
        newErrors.cancer_type = "Only letters, spaces, and hyphens allowed"
      }
      
      // Distance validation
      if (formData.treatment_center_distance_miles < 0) {
        newErrors.treatment_center_distance_miles = "Cannot be negative"
      } else if (formData.treatment_center_distance_miles > 500) {
        newErrors.treatment_center_distance_miles = "Distance seems unrealistic (max 500 miles)"
      }
      
      // Business logic validation
      if (formData.monthly_income > 0 && formData.monthly_rent_cost > formData.monthly_income * 0.95) {
        console.warn("Rent is over 95% of income - extreme financial stress detected")
        // Don't block submission - this is a real scenario we want to help with
      }
      
      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
      if (validate()) {
          onSubmit({ ...formData, id: username })
      }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="glass-morphism p-8 md:p-12 rounded-[2.5rem] w-full max-w-5xl mx-auto border border-white/10 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative background blob */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-la-sunset/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="flex justify-between items-end mb-12 pb-6 border-b border-white/5 relative z-10">
        <div>
          <h2 className="text-4xl font-black flex items-center gap-3 mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Profile Setup</span>
          </h2>
          <p className="text-base opacity-60">Customize your LA experience.</p>
        </div>
        <div className="px-4 py-2 bg-la-ocean/10 rounded-full border border-la-ocean/30 text-xs font-bold text-la-ocean tracking-wider">
           LOS ANGELES COUNTY
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* Left Column: Demographics */}
        <div className="space-y-8">
          <InputGroup label="Location & Housing" icon={MapPin} helpText="Your zip code determines available local resources and average cost of living adjustments.">
             <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="w-full">
                    <input 
                      name="zip_code" 
                      placeholder="Zip Code" 
                      value={formData.zip_code} 
                      onChange={handleChange}
                      className={`w-full bg-black/20 border rounded-xl p-4 focus:border-la-ocean outline-none transition-all font-mono text-sm ${errors.zip_code ? 'border-brand-accent' : 'border-white/10 hover:border-white/20'}`}
                    />
                    {errors.zip_code && <p className="text-brand-accent text-[10px] mt-1 ml-1 font-bold">{errors.zip_code}</p>}
                </div>
                <div className="w-full">
                    <input 
                       type="number"
                       name="monthly_rent_cost" 
                       placeholder="Housing Cost"
                       value={formData.monthly_rent_cost} 
                       onChange={handleChange}
                       className={`w-full bg-black/20 border rounded-xl p-4 focus:border-la-ocean outline-none transition-all font-mono text-sm ${errors.monthly_rent_cost ? 'border-brand-accent' : 'border-white/10 hover:border-white/20'}`}
                    />
                    {errors.monthly_rent_cost && <p className="text-brand-accent text-[10px] mt-1 ml-1 font-bold">{errors.monthly_rent_cost}</p>}
                </div>
             </div>
             <div className="grid grid-cols-3 gap-2">
                {['Renter', 'Owner', 'Unhoused'].map(status => (
                  <SelectionCard 
                    key={status}
                    label={status} 
                    selected={formData.housing_status === status} 
                    onClick={() => setField('housing_status', status)} 
                  />
                ))}
             </div>
          </InputGroup>

          <InputGroup label="Employment & Income" icon={Briefcase} helpText="This helps us calculate your financial toxicity risk score.">
            <div className="mb-4">
                <input 
                   type="number"
                   name="monthly_income" 
                   placeholder="Monthly Income ($)"
                   value={formData.monthly_income} 
                   onChange={handleChange}
                   className={`w-full bg-black/20 border rounded-xl p-4 focus:border-la-palm outline-none transition-all font-mono text-lg ${errors.monthly_income ? 'border-brand-accent' : 'border-white/10 hover:border-white/20'}`}
                />
                {errors.monthly_income && <p className="text-brand-accent text-[10px] mt-1 ml-1 font-bold">{errors.monthly_income}</p>}
            </div>
            <div className="grid grid-cols-2 gap-2">
                {[ 'Full-Time', 'Part-Time', 'Gig Economy', 'Unemployed'].map(type => (
                  <SelectionCard 
                    key={type}
                    label={type} 
                    selected={formData.employment_type === type} 
                    onClick={() => setField('employment_type', type)} 
                  />
                ))}
            </div>
          </InputGroup>
        </div>

        {/* Right Column: Medical & Insurance */}
        <div className="space-y-8">
            <InputGroup label="Health Coverage" icon={Shield} helpText="Different insurance types have different waiting periods and specialist access rules in LA County.">
              <div className="grid grid-cols-2 gap-2">
                  {[ 'Medi-Cal', 'PPO', 'HMO', 'Uninsured'].map(type => (
                    <SelectionCard 
                      key={type}
                      label={type} 
                      selected={formData.insurance_type === type} 
                      onClick={() => setField('insurance_type', type)} 
                    />
                  ))}
              </div>
            </InputGroup>

            <InputGroup label="Diagnosis Details" icon={HeartPulse} helpText="Specific diagnosis codes trigger different state protections (e.g. SB 987).">
                <input 
                  name="cancer_type" 
                  value={formData.cancer_type} 
                  onChange={handleChange}
                  className={`w-full bg-black/20 border rounded-xl p-4 mb-4 focus:border-la-sunset outline-none transition-all font-bold text-lg ${errors.cancer_type ? 'border-brand-accent' : 'border-white/10 hover:border-white/20'}`} 
                />
                {errors.cancer_type && <p className="text-brand-accent text-[10px] -mt-3 mb-4 ml-1 font-bold">{errors.cancer_type}</p>}
                 <div className="flex items-center gap-4 bg-la-sunset/5 border border-la-sunset/20 p-4 rounded-xl cursor-pointer hover:bg-la-sunset/10 transition-colors group" onClick={() => setField('requires_biomarker_testing', !formData.requires_biomarker_testing)}>
                    <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all ${formData.requires_biomarker_testing ? 'bg-la-sunset border-la-sunset' : 'border-white/30 group-hover:border-white/50'}`}>
                        {formData.requires_biomarker_testing && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                          <span className="text-sm font-bold block">Biomarker / DNA Testing</span>
                          <Tooltip text="Testing for specific genes, proteins, or other molecules that provide information about cancer." />
                      </div>
                      <span className="text-[10px] opacity-50 uppercase font-black tracking-wider">Crucial for Targeted Therapy</span>
                    </div>
                  </div>
            </InputGroup>
        </div>

      </div>

      <button 
        onClick={handleSubmit}
        className="w-full bg-gradient-to-r from-la-sunset to-la-sunset/80 hover:brightness-110 text-white font-black py-6 rounded-2xl mt-12 flex justify-center items-center gap-3 transition-all shadow-xl shadow-la-sunset/20 hover:scale-[1.01] active:scale-95 text-lg"
      >
        L.A. SURVIVAL ANALYSIS <ChevronRight size={24} />
      </button>
    </motion.div>
  )
}

const Dashboard = ({ analysis, username, onNext, onBack }) => {
  const laFacts = [
    "Did you know? LA County has over 10 million residents, making it larger than 41 US states.",
    "Pro Tip: Medi-Cal covers transportation to appointments if you have no other way to get there.",
    "LA Insight: There are over 500 clinical trials active in Los Angeles right now.",
    "Fact: The 'Cancer Tax' refers to the $1,200/mo average hidden costs of treatment."
  ]
  const [fact] = useState(laFacts[Math.floor(Math.random() * laFacts.length)])

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors group" title="Back to Profile">
                <ArrowLeft size={24} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </button>
            <h2 className="text-2xl font-black text-la-sunset uppercase tracking-tighter">Impact Analysis</h2>
        </div>
        <div className="text-xs font-bold opacity-50 uppercase tracking-widest">Navigator: {username}</div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-morphism p-6 rounded-3xl relative overflow-hidden group hover:bg-white/5 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><TrendingDown size={60} /></div>
          <h3 className="text-xs uppercase font-bold opacity-60 mb-2">Disposable Income</h3>
          <p className={`text-4xl font-bold ${analysis.disposable_income < 1000 ? 'text-brand-accent' : 'text-la-palm'}`}>
            ${analysis.disposable_income}
          </p>
          <p className="text-xs mt-2 opacity-60">Remaining after housing costs</p>
        </div>
        
        <div className="col-span-2 glass-morphism p-6 rounded-3xl relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-la-ocean/20 blur-[50px] rounded-full"></div>
          <h3 className="text-xs uppercase font-bold opacity-60 mb-4">Risk Factors Detected</h3>
          <ul className="space-y-3 relative z-10">
            {analysis.warnings.map((w, i) => (
              <li key={i} className="flex items-start gap-3 text-la-sunset">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span className="text-sm font-bold">{w}</span>
              </li>
            ))}
            {analysis.matched_policies.length > 0 && (
              <li className="flex items-start gap-3 text-la-ocean">
                <FileText size={18} className="shrink-0 mt-0.5" />
                <span className="text-sm font-bold">{analysis.matched_policies.length} Policies identified that could help your case.</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="glass-morphism p-8 rounded-3xl border-l-4 border-l-la-sunset bg-gradient-to-r from-la-sunset/5 to-transparent">
          <h3 className="text-xl font-bold mb-4 italic text-la-sunset">L.A. Navigator Insight</h3>
          <p className="opacity-90 leading-relaxed text-lg font-medium">
            "{analysis.summary || "Analyzing your specific situation against California's latest policy documents..."}"
          </p>
          <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3 opacity-60">
             <div className="bg-la-ocean/20 p-2 rounded-full"><MapPin size={14} /></div>
             <p className="text-xs font-mono uppercase tracking-widest">{fact}</p>
          </div>
      </div>

      <button 
        onClick={onNext}
        className="w-full bg-la-ocean hover:bg-la-ocean/80 text-white font-black py-5 rounded-2xl flex justify-center items-center gap-2 transition-all mt-4 shadow-xl shadow-la-ocean/20"
      >
        VIEW ADVOCACY OPTIONS <Shield size={20} />
      </button>
    </motion.div>
  )
}

const ActionView = ({ analysis, username, onBack }) => {
  const [emailDraft, setEmailDraft] = useState(null)
  const [loading, setLoading] = useState(false)

  const generateEmail = async (policy) => {
    setLoading(true)
    try {
      const response = await axios.post('http://127.0.0.1:8000/generate-email', {
        user_profile: {
            id: username,
            location: {
              zip_code: analysis.user_context.zip_code,
              city: "Los Angeles",
              housing_status: analysis.user_context.housing_status,
              monthly_rent_cost: analysis.user_context.monthly_rent_cost
            },
            financials: {
              insurance_type: analysis.user_context.insurance_type,
              employment_type: analysis.user_context.employment_type,
              monthly_income: analysis.user_context.monthly_income
            },
            medical_context: {
              cancer_type: analysis.user_context.cancer_type,
              stage: analysis.user_context.stage,
              requires_biomarker_testing: analysis.user_context.requires_biomarker_testing,
              treatment_center_distance_miles: analysis.user_context.treatment_center_distance_miles
            }
        },
        policy: policy
      })
      setEmailDraft(response.data.email)
    } catch (error) {
      console.error("Failed to generate email", error)
      setEmailDraft("Error: Could not connect to the AI engine. Please ensure the backend is running and HUGGINGFACEHUB_API_TOKEN is set.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors group" title="Back to Dashboard">
              <ArrowLeft size={24} className="opacity-50 group-hover:opacity-100 transition-opacity" />
          </button>
          <h2 className="text-3xl font-bold text-center flex-1 pr-12">Take Policy Action</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analysis.matched_policies.map((policy) => (
          <motion.div 
            key={policy.policy_id}
            whileHover={{ scale: 1.02 }}
            className="glass-morphism p-6 rounded-3xl border border-white/10"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="bg-brand-primary/20 text-brand-primary text-[10px] font-black uppercase px-2 py-1 rounded-md">{policy.policy_id}</span>
              <FileText className="opacity-20" size={24} />
            </div>
            <h4 className="font-bold text-lg mb-2">{policy.name}</h4>
            <p className="text-sm opacity-70 mb-6">{policy.description}</p>
            <button 
              onClick={() => generateEmail(policy)}
              className="group flex items-center gap-2 text-brand-primary font-bold text-sm"
            >
              Draft Advocacy Email <Send size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {emailDraft && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-morphism p-8 rounded-3xl border border-brand-primary/30 mt-12"
          >
            <h5 className="text-xs uppercase font-bold text-brand-primary mb-4 tracking-widest">AI-Generated Policy Response</h5>
            <div className="bg-black/40 p-6 rounded-xl font-mono text-sm leading-relaxed whitespace-pre-wrap">
              {emailDraft}
            </div>
            <div className="flex gap-4 mt-6">
              <button 
                onClick={() => {
                    navigator.clipboard.writeText(emailDraft);
                    alert("Copied to clipboard!");
                }}
                className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-6 rounded-xl transition-all"
              >
                Copy to Clipboard
              </button>
              <button className="bg-brand-primary hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2">
                Open Mail App <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(() => localStorage.getItem('survivla_user'))
  const [step, setStep] = useState(0)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [initialProfile, setInitialProfile] = useState(null)

  useEffect(() => {
    if (user) {
      localStorage.setItem('survivla_user', user)
      // Attempt to pre-fetch profile if user is logged in
      axios.get(`http://127.0.0.1:8000/profile/${user}`)
        .then(res => setInitialProfile(res.data))
        .catch(() => {}) // Ignore if no profile found yet
    } else {
      localStorage.removeItem('survivla_user')
    }
  }, [user])

  const handleLogin = (username, profile) => {
    setUser(username)
    if (profile) {
      setInitialProfile(profile)
    }
    setStep(0)
  }

  const handleLogout = () => {
    setUser(null)
    setAnalysis(null)
    setStep(0)
    setInitialProfile(null)
    localStorage.removeItem('survivla_user')
  }

  const handleProfileSubmit = async (data) => {
    setLoading(true)
    try {
      const response = await axios.post('http://127.0.0.1:8000/analyze', {
        id: user,
        location: {
          zip_code: data.zip_code,
          city: "Los Angeles",
          housing_status: data.housing_status,
          monthly_rent_cost: data.monthly_rent_cost
        },
        financials: {
          insurance_type: data.insurance_type,
          employment_type: data.employment_type,
          monthly_income: data.monthly_income
        },
        medical_context: {
          cancer_type: data.cancer_type,
          stage: data.stage,
          requires_biomarker_testing: data.requires_biomarker_testing,
          treatment_center_distance_miles: data.treatment_center_distance_miles
        }
      })
      
      setAnalysis({
          ...response.data,
          user_context: data
      })
      setStep(1)
    } catch (error) {
      console.error("Analysis Error:", error)
      
      // Handle validation errors (422)
      if (error.response?.status === 422 && error.response?.data?.detail?.errors) {
        const validationErrors = error.response.data.detail.errors
        const errorMessage = `Data validation failed:\n\n${validationErrors.join('\n')}`
        alert(errorMessage)
      } else {
        const message = error.response?.data?.detail?.message || error.response?.data?.detail || error.message || "Unknown error"
        alert(`Analysis failed: ${message}\n\nPlease check if backend is running and all fields are valid.`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pb-20 selection:bg-la-sunset selection:text-white overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-la-palm/5 to-transparent pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-la-sunset/10 blur-[120px] rounded-full pointer-events-none" />
      <Navbar user={user} onLogout={handleLogout} />
      
      <main className="pt-32 px-6 max-w-7xl mx-auto">
        {!user ? (
          <AuthScreen onLogin={handleLogin} />
        ) : (
          <>
            <header className="text-center mb-12">
                <motion.h1 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-4xl md:text-7xl font-black mb-4 tracking-tighter"
                >
                  <span className="text-brand-primary">SECURE</span> NAVIGATOR
                </motion.h1>
                <div className="flex items-center justify-center gap-2 opacity-50 uppercase text-[10px] font-black tracking-[0.3em]">
                  <Activity size={12} className="text-brand-primary" /> Personalized for {user}
                </div>
            </header>

            <StepIndicator currentStep={step} />

            <div className="relative">
              {loading && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/80 backdrop-blur-sm">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-brand-primary mx-auto mb-4"></div>
                    <p className="text-brand-primary font-black animate-pulse">ANALYZING POLICY GAPS...</p>
                  </div>
                </div>
              )}

              {step === 0 && <ProfileForm onSubmit={handleProfileSubmit} username={user} initialData={initialProfile} />}
              {step === 1 && <Dashboard analysis={analysis} username={user} onNext={() => setStep(2)} onBack={() => setStep(0)} />}
              {step === 2 && <ActionView analysis={analysis} username={user} onBack={() => setStep(1)} />}
            </div>
          </>
        )}
      </main>

      <footer className="mt-32 border-t border-white/10 glass-morphism bg-[#0f172a]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            {/* Brand Column */}
            <div className="col-span-1 md:col-span-2 space-y-4">
               <div className="flex items-center gap-3 group cursor-pointer">
                  <Shield size={28} className="text-la-sunset fill-la-sunset/20 group-hover:fill-la-sunset/30 transition-all" />
                  <div>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-2xl font-black tracking-tighter text-white">SURVIV</span>
                      <span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-la-sunset via-la-palm to-la-ocean">LA</span>
                    </div>
                    <div className="text-[7px] uppercase font-black tracking-[0.2em] text-white/30 -mt-1">POLICY NAVIGATOR</div>
                  </div>
               </div>
               <p className="text-sm opacity-60 max-w-xs leading-relaxed">
                 Empowering Angelenos to navigate the complexities of cancer care through policy awareness and financial advocacy.
               </p>
               <div className="flex gap-4 pt-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-white/5 hover:bg-la-sunset/20 flex items-center justify-center transition-colors cursor-pointer border border-white/10 hover:border-la-sunset/50">
                        <Activity size={14} className="opacity-50" />
                    </div>
                  ))}
               </div>
            </div>

            {/* Links Column */}
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-la-palm">Resources</h4>
              <ul className="space-y-2 text-sm opacity-60">
                <li className="hover:text-la-palm cursor-pointer transition-colors">Emergency Support</li>
                <li className="hover:text-la-palm cursor-pointer transition-colors">Find a Navigator</li>
                <li className="hover:text-la-palm cursor-pointer transition-colors">Legal Aid Foundation</li>
                <li className="hover:text-la-palm cursor-pointer transition-colors">Housing Rights</li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-la-ocean">Legal</h4>
              <ul className="space-y-2 text-sm opacity-60">
                <li className="hover:text-la-ocean cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-la-ocean cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-la-ocean cursor-pointer transition-colors">Cookie Settings</li>
                <li className="hover:text-la-ocean cursor-pointer transition-colors">Accessibility</li>
              </ul>
            </div>
            
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-40 text-[10px] uppercase font-black tracking-wider">
             <p>© 2026 ACS CAN • LOS ANGELES DIVISION</p>
             <p className="flex items-center gap-2">
               Made with <HeartPulse size={10} className="text-red-500 fill-red-500 animate-pulse" /> in Los Angeles, CA
             </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
