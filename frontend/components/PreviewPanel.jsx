import QRCode from 'qrcode.react';

const PreviewPanel = ({
                          text,
                          size,
                          color,
                          backgroundColor,
                          includeLogo,
                          logoPreview,
                          qrRef,
                          canvasRef
                      }) => {
    const previewSize = Math.min(size, 405);

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-3 text-center">Preview</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex items-center justify-center min-h-[300px] bg-gray-50">
                <div className="flex flex-col items-center">
                    <div ref={qrRef} style={{ display: 'none' }}>
                        <QRCode
                            value={text || ' '}
                            size={size}
                            fgColor={color}
                            bgColor={backgroundColor}
                            level="H"
                            includeMargin={true}
                            renderAs="canvas"
                        />
                    </div>

                    {includeLogo && logoPreview ? (
                        <div className="relative">
                            <canvas
                                ref={canvasRef}
                                style={{
                                    width: previewSize,
                                    height: previewSize,
                                }}
                                className="shadow-lg rounded-xl border-4 border-white bg-white"
                            />
                            <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-md">
                                🎨 With Logo
                            </div>
                        </div>
                    ) : (
                        <div id="qr-preview" className="shadow-lg rounded-xl border-4 border-white bg-white p-1">
                            <QRCode
                                value={text || 'https://example.com'}
                                size={previewSize}
                                fgColor={color}
                                bgColor={backgroundColor}
                                level="H"
                                includeMargin={true}
                                renderAs="svg"
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-4 text-center text-sm text-gray-600">
                <p>Preview size: {previewSize}px</p>
                {includeLogo && logoPreview && (
                    <p className="text-xs text-blue-500 mt-1">Logo included in QR code</p>
                )}
            </div>
        </div>
    );
};

export default PreviewPanel;