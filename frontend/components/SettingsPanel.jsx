const SettingsPanel = ({
                           text,
                           setText,
                           size,
                           setSize,
                           color,
                           setColor,
                           backgroundColor,
                           setBackgroundColor,
                           includeLogo,
                           setIncludeLogo,
                           logoFile,
                           handleLogoUpload,
                           removeLogo,
                           logoPreview,
                           handleGenerate,
                           loading,
                           error
                       }) => {
    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">QR Code Settings</h2>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Text or URL *
                    </label>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Enter text or URL for your QR code..."
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                        rows="3"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Size: <span className="text-blue-500">{size}px</span>
                        </label>
                        <input
                            type="range"
                            min="100"
                            max="300"
                            value={size}
                            onChange={(e) => setSize(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>100px</span>
                            <span>300px</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-center">
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="includeLogo"
                                checked={includeLogo}
                                onChange={(e) => setIncludeLogo(e.target.checked)}
                                className="h-5 w-5 text-blue-500 rounded focus:ring-blue-400 border-gray-200"
                            />
                            <label htmlFor="includeLogo" className="ml-3 text-sm font-semibold text-gray-700">
                                Include Logo
                            </label>
                        </div>
                    </div>
                </div>

                {includeLogo && (
                    <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                            Upload Logo
                        </label>
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="flex-1">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleLogoUpload}
                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                            </div>
                            {logoFile && (
                                <button
                                    onClick={removeLogo}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors duration-200 whitespace-nowrap"
                                >
                                    Remove Logo
                                </button>
                            )}
                        </div>
                        {logoFile && (
                            <div className="mt-4">
                                <p className="text-sm text-gray-600 mb-2">
                                    <span className="font-semibold">Selected:</span> {logoFile.name}
                                </p>
                                {logoPreview && (
                                    <div className="mt-3">
                                        <p className="text-sm font-semibold text-gray-700 mb-2">Logo Preview:</p>
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={logoPreview}
                                                alt="Logo preview"
                                                className="w-20 h-20 object-contain border-2 border-gray-300 rounded-lg bg-white p-1"
                                            />
                                            <div className="text-sm text-gray-600">
                                                <p>Logo will be placed in the center</p>
                                                <p className="text-xs text-gray-500 mt-1">Auto-sized to 20% of QR code</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="space-y-1">
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                            QR Color
                        </label>
                        <div className="flex items-center gap-0">
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="w-9 h-9 rounded border border-gray-300 cursor-pointer flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0 pl-2">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                    <span className="text-xs font-medium text-gray-900 truncate">{color}</span>
                                    <div
                                        className="w-2.5 h-2.5 rounded border border-gray-300 flex-shrink-0"
                                        style={{ backgroundColor: color }}
                                    />
                                </div>
                                <span className="text-xs text-gray-500">Click to edit</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                            BG Color
                        </label>
                        <div className="flex items-center">
                            <input
                                type="color"
                                value={backgroundColor}
                                onChange={(e) => setBackgroundColor(e.target.value)}
                                className="w-9 h-9 rounded border border-gray-300 cursor-pointer flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0 pl-2">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                    <span className="text-xs font-medium text-gray-900 truncate">{backgroundColor}</span>
                                    <div
                                        className="w-2.5 h-2.5 rounded border border-gray-300 flex-shrink-0"
                                        style={{ backgroundColor: backgroundColor }}
                                    />
                                </div>
                                <span className="text-xs text-gray-500">Click to edit</span>
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading || !text.trim()}
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating QR Code...
                        </span>
                    ) : (
                        'Generate QR Code'
                    )}
                </button>

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                        <div className="flex items-center">
                            <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            <span className="text-red-700 font-medium text-sm">{error}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SettingsPanel;