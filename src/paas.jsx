import { useState } from 'react';
import './input.css'

function Pass() {
    const [length, setLength] = useState(12)
    const [up, setUp] = useState(false)
    const [low, setLow] = useState(false)
    const [num, setNum] = useState(false)
    const [special, setSpecial] = useState(false)
    const [pass, setPass] = useState('')
    const [copy, setCopy] = useState(false)

    function main() {
        let charset = '';
        let newpassword = '';
        
        if (up) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (low) charset += "abcdefghijklmnopqrstuvwxyz";
        if (num) charset += '0123456789';
        if (special) charset += '!@#$%^&~`()';

        if (charset === '') {
            alert('Please select at least one character type');
            return;
        }

        for (let i = 0; i < length; i++) {
            newpassword += charset.charAt(Math.floor(Math.random() * charset.length))
        }
        setPass(newpassword)
        setCopy(false)
    }

    function getcopy() {
        if (pass) {
            navigator.clipboard.writeText(pass);
            setCopy(true)
            setTimeout(() => setCopy(false), 2000);
        }
    }

    function getStrength() {
        let strength = 0;
        
        if (up) strength++;
        if (low) strength++;
        if (num) strength++;
        if (special) strength++;
        if (length >= 12) strength++;
        if (length >= 16) strength++;

        if (strength <= 2) return { text: 'Weak', color: 'text-red-500', bg: 'bg-red-100' }
        if (strength <= 4) return { text: 'Medium', color: 'text-orange-500', bg: 'bg-orange-100' }
        return { text: 'Strong', color: 'text-green-500', bg: 'bg-green-100' }
    }

    const strengthInfo = getStrength();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="text-6xl mb-4">🔐</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Password Generator
                    </h2>
                    <p className="text-gray-600 text-sm">
                        Create strong and secure password to keep your account safe online.
                    </p>
                </div>

                <div className="mb-6">
                    <div className="flex gap-2 mb-3">
                        <input 
                            type="text" 
                            value={pass}
                            readOnly 
                            placeholder="Generated password will appear here"
                            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg font-mono text-sm focus:outline-none focus:border-purple-500 transition-colors"
                        />
                        <button 
                            onClick={getcopy}
                            className={`px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
                                copy 
                                    ? 'bg-green-500 hover:bg-green-600' 
                                    : 'bg-purple-600 hover:bg-purple-700'
                            }`}
                        >
                            {copy ? '✓ Copied' : 'Copy'}
                        </button>
                    </div>

                    {pass && (
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${strengthInfo.bg}`}>
                            <span className="font-semibold text-gray-700">Strength:</span>
                            <span className={`font-bold ${strengthInfo.color}`}>
                                {strengthInfo.text}
                            </span>
                        </div>
                    )}
                </div>

                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <p className="font-semibold text-gray-700">Password Length</p>
                        <span className="text-xl font-bold text-purple-600">{length}</span>
                    </div>
                    <input 
                        type="range" 
                        min="4" 
                        max="20" 
                        value={length}
                        onChange={(e) => setLength(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>4</span>
                        <span>20</span>
                    </div>
                </div>

                <div className="mb-6 space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <label className="font-medium text-gray-700 cursor-pointer flex-1">
                            Uppercase (A-Z)
                        </label>
                        <input 
                            type="checkbox" 
                            checked={up}
                            onChange={(e) => setUp(e.target.checked)}
                            className="w-5 h-5 accent-purple-600 cursor-pointer"
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <label className="font-medium text-gray-700 cursor-pointer flex-1">
                            Lowercase (a-z)
                        </label>
                        <input 
                            type="checkbox" 
                            checked={low}
                            onChange={(e) => setLow(e.target.checked)}
                            className="w-5 h-5 accent-purple-600 cursor-pointer"
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <label className="font-medium text-gray-700 cursor-pointer flex-1">
                            Numbers (0-9)
                        </label>
                        <input 
                            type="checkbox" 
                            checked={num}
                            onChange={(e) => setNum(e.target.checked)}
                            className="w-5 h-5 accent-purple-600 cursor-pointer"
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <label className="font-medium text-gray-700 cursor-pointer flex-1">
                            Special Characters (!@#$)
                        </label>
                        <input 
                            type="checkbox" 
                            checked={special}
                            onChange={(e) => setSpecial(e.target.checked)}
                            className="w-5 h-5 accent-purple-600 cursor-pointer"
                        />
                    </div>
                </div>

                <button 
                    onClick={main}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                    Generate Password
                </button>
            </div>
        </div>
    )
}

export default Pass;