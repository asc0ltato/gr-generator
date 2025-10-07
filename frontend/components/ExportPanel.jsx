const ExportPanel = ({ downloadPNG, downloadSVG, shareQR, includeLogo, logoPreview }) => {
    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Export QR Code</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                    onClick={downloadPNG}
                    className="flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg border border-green-600"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span className="font-semibold text-center">Download PNG</span>
                    <span className="text-xs opacity-90 text-center">High quality image</span>
                </button>

                <button
                    onClick={downloadSVG}
                    disabled={includeLogo && logoPreview}
                    className="flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-yellow-500 to-amber-600 text-white rounded-xl hover:from-yellow-600 hover:to-amber-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg border border-yellow-600 disabled:border-gray-400"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span className="font-semibold text-center">Download SVG</span>
                    <span className="text-xs opacity-90 text-center">
                        {includeLogo && logoPreview ? 'Not available with logo' : 'Scalable vector'}
                    </span>
                </button>

                <button
                    onClick={shareQR}
                    className="flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg border border-blue-600"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    <span className="font-semibold text-center">Share QR Code</span>
                    <span className="text-xs opacity-90 text-center">Share with others</span>
                </button>
            </div>
        </div>
    );
};

export default ExportPanel;