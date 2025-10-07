'use client';
import { useState, useRef, useEffect } from 'react';
import { qrAPI } from '../lib/api';
import SettingsPanel from './SettingsPanel';
import PreviewPanel from './PreviewPanel';
import ExportPanel from './ExportPanel';
import GeneratedQRPanel from './GeneratedQRPanel';

const QRCodeGenerator = () => {
    const [text, setText] = useState('');
    const [size, setSize] = useState(300);
    const [color, setColor] = useState('#000000');
    const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
    const [includeLogo, setIncludeLogo] = useState(false);
    const [logoFile, setLogoFile] = useState(null);
    const [logoPreview, setLogoPreview] = useState(null);
    const [generatedQR, setGeneratedQR] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);

    const qrRef = useRef();
    const canvasRef = useRef();

    useEffect(() => {
        if (logoFile) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setLogoPreview(e.target.result);
            };
            reader.readAsDataURL(logoFile);
        } else {
            setLogoPreview(null);
        }
    }, [logoFile]);

    const drawQRWithLogo = () => {
        if (!qrRef.current || !logoPreview) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const qrCanvas = qrRef.current.querySelector('canvas');

        if (!qrCanvas) return;

        canvas.width = size;
        canvas.height = size;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(qrCanvas, 0, 0, size, size);

        const logoSize = size * 0.2;
        const logoX = (size - logoSize) / 2;
        const logoY = (size - logoSize) / 2;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(logoX - 2, logoY - 2, logoSize + 4, logoSize + 4);

        const logoImg = new Image();
        logoImg.onload = () => {
            ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
        };
        logoImg.src = logoPreview;
    };

    useEffect(() => {
        if (includeLogo && logoPreview && text) {
            setTimeout(drawQRWithLogo, 100);
        }
    }, [includeLogo, logoPreview, text, size, color, backgroundColor]);

    const handleGenerate = async () => {
        if (!text.trim()) {
            setError('Please enter text or URL');
            return;
        }

        if (text.startsWith('http')) {
            try {
                new URL(text);
            } catch (_) {
                setError('Please enter a valid URL');
                return;
            }
        }

        setLoading(true);
        setError('');

        try {
            const requestData = {
                text: text.trim(),
                size: Number(size),
                color: color,
                backgroundColor: backgroundColor,
                includeLogo: Boolean(includeLogo && logoPreview)
            };

            if (includeLogo && logoPreview) {
                requestData.logoData = logoPreview;
            }

            const result = await qrAPI.generate(requestData);

            if (result.success) {
                setGeneratedQR(result.data);
            } else {
                setError(result.error || 'Failed to generate QR code');
            }
        } catch (err) {
            console.error('Generation error:', err);
            setError('Failed to generate QR code. Please check if backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const downloadPNG = () => {
        let canvasToUse;

        if (includeLogo && logoPreview) {
            canvasToUse = canvasRef.current;
        } else {
            canvasToUse = qrRef.current?.querySelector('canvas');
        }

        if (canvasToUse) {
            const pngUrl = canvasToUse.toDataURL('image/png');
            const downloadLink = document.createElement('a');
            downloadLink.href = pngUrl;
            downloadLink.download = `qr-code-${Date.now()}.png`;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        }
    };

    const downloadSVG = () => {
        if (includeLogo && logoPreview) {
            alert('SVG download is not available when logo is included. Please remove the logo or use PNG download.');
            return;
        }

        const svgElement = document.querySelector('#qr-preview svg');

        if (!svgElement) {
            alert('No SVG found. Please generate a QR code first.');
            return;
        }

        try {
            const clonedSvg = svgElement.cloneNode(true);

            clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            clonedSvg.setAttribute('version', '1.1');

            const serializer = new XMLSerializer();
            let svgString = serializer.serializeToString(clonedSvg);

            svgString = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n' + svgString;

            const blob = new Blob([svgString], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);

            const downloadLink = document.createElement('a');
            downloadLink.href = url;
            downloadLink.download = `qr-code-${Date.now()}.svg`;

            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);

            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading SVG:', error);
            alert('Error downloading SVG file. Please try again.');
        }
    };

    const shareQR = async () => {
        let canvasToUse;

        if (includeLogo && logoPreview) {
            canvasToUse = canvasRef.current;
        } else {
            canvasToUse = qrRef.current?.querySelector('canvas');
        }

        if (canvasToUse) {
            try {
                canvasToUse.toBlob(async (blob) => {
                    const file = new File([blob], 'qr-code.png', { type: 'image/png' });

                    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                        await navigator.share({
                            title: 'QR Code',
                            text: 'Check out this QR code!',
                            files: [file]
                        });
                    } else {
                        downloadPNG();
                    }
                });
            } catch (err) {
                console.error('Error sharing:', err);
                downloadPNG();
            }
        }
    };

    const handleLogoUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setError('Please upload an image file');
                return;
            }

            if (file.size > 2 * 1024 * 1024) {
                setError('Logo file size should be less than 2MB');
                return;
            }

            setLogoFile(file);
            setIncludeLogo(true);
        }
    };

    const removeLogo = () => {
        setLogoFile(null);
        setLogoPreview(null);
        setIncludeLogo(false);
    };

    const loadHistory = async () => {
        try {
            const result = await qrAPI.getHistory();
            if (result.success) {
                setHistory(result.data);
                setShowHistory(true);
            }
        } catch (error) {
            console.error('Error loading history:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        QR Code Generator
                    </h1>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <div className="space-y-8">
                        <SettingsPanel
                            text={text}
                            setText={setText}
                            size={size}
                            setSize={setSize}
                            color={color}
                            setColor={setColor}
                            backgroundColor={backgroundColor}
                            setBackgroundColor={setBackgroundColor}
                            includeLogo={includeLogo}
                            setIncludeLogo={setIncludeLogo}
                            logoFile={logoFile}
                            handleLogoUpload={handleLogoUpload}
                            removeLogo={removeLogo}
                            logoPreview={logoPreview}
                            handleGenerate={handleGenerate}
                            loading={loading}
                            error={error}
                        />

                        {(text || generatedQR) && (
                            <ExportPanel
                                downloadPNG={downloadPNG}
                                downloadSVG={downloadSVG}
                                shareQR={shareQR}
                                includeLogo={includeLogo}
                                logoPreview={logoPreview}
                            />
                        )}
                    </div>

                    <div className="space-y-8">
                        <PreviewPanel
                            text={text}
                            size={size}
                            color={color}
                            backgroundColor={backgroundColor}
                            includeLogo={includeLogo}
                            logoPreview={logoPreview}
                            qrRef={qrRef}
                            canvasRef={canvasRef}
                        />

                        {generatedQR && (
                            <GeneratedQRPanel generatedQR={generatedQR} />
                        )}
                    </div>
                </div>

                <button
                    onClick={loadHistory}
                    className="mt-6 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 "
                >
                    View History
                </button>

                {showHistory && (
                    <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold mb-4">Generation History</h3>
                        <div className="space-y-4 max-h-90 overflow-y-auto">
                            {history.map((record, index) => (
                                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                    <div className="grid grid-cols-1 gap-2">
                                        <div>
                                            <span className="font-semibold text-gray-700">Text: </span>
                                            <span className="text-blue-600 break-words">{record.text}</span>
                                        </div>
                                        <div>
                                            <span className="font-semibold text-gray-700">Date: </span>
                                            <span className="text-green-600">{record.date}</span>
                                        </div>
                                        <div>
                                            <span className="font-semibold text-gray-700">Params: </span>
                                            <pre className="text-xs text-gray-600 bg-white p-2 rounded border mt-1 overflow-x-auto">
                                                {typeof record.params === 'string'
                                                    ? record.params
                                                    : JSON.stringify(record.params, null, 2)
                                                }
                                            </pre>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QRCodeGenerator;