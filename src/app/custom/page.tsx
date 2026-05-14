'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Upload, FileText, Droplet, Ruler, Clock, CheckCircle, X } from 'lucide-react';

const MATERIALS = [
  { id: 'pla', name: 'PLA Plastic', price: 0.05, description: 'Biodegradable, easy to print, great for prototypes' },
  { id: 'abs', name: 'ABS Plastic', price: 0.06, description: 'Durable, heat-resistant, slightly more expensive' },
  { id: 'resin', name: 'Resin', price: 0.12, description: 'High detail, smooth finish, more fragile' },
  { id: 'tpu', name: 'TPU Flexible', price: 0.08, description: 'Rubber-like, flexible, great for cases' },
];

export default function CustomPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState('pla');
  const [infill, setInfill] = useState(20);
  const [quantity, setQuantity] = useState(1);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selectedFile: File) => {
    const validExtensions = ['.stl', '.obj', '.3mf', '.step', '.stp'];
    const ext = selectedFile.name.toLowerCase().slice(selectedFile.name.lastIndexOf('.'));
    if (!validExtensions.includes(ext)) {
      alert('Please upload a valid 3D file (.stl, .obj, .3mf, .step, .stp)');
      return;
    }
    setFile(selectedFile);
    calculatePrice(selectedFile.size);
  };

  const calculatePrice = (fileSize: number) => {
    const material = MATERIALS.find((m) => m.id === selectedMaterial);
    if (!material) return;

    // Simplified pricing: base on file size as proxy for print volume
    const baseVolume = fileSize / 1024; // KB as proxy
    const volumePrice = baseVolume * material.price * 10;
    const total = volumePrice * quantity;
    setEstimatedPrice(Math.max(9.99, Math.min(total, 500)));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFileSelect(droppedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleMaterialChange = (materialId: string) => {
    setSelectedMaterial(materialId);
    if (file) calculatePrice(file.size);
  };

  const handleInfillChange = (value: number) => {
    setInfill(value);
    if (file) calculatePrice(file.size);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Custom 3D Print</h1>
          <p className="text-gray-600 mt-2">
            Upload your 3D design and get an instant quote
          </p>
        </div>

        {/* File Upload */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary-500" />
            Upload Your 3D File
          </h2>

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={() => setDragOver(false)}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
              dragOver
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".stl,.obj,.3mf,.step,.stp"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
            />
            {file ? (
              <div className="flex items-center justify-center gap-3">
                <FileText className="w-8 h-8 text-primary-500" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                    setEstimatedPrice(null);
                  }}
                  className="ml-4 p-1 hover:bg-gray-200 rounded"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">
                  Drag and drop your 3D file here, or <span className="text-primary-600 font-medium">browse</span>
                </p>
                <p className="text-sm text-gray-400">
                  Supported formats: STL, OBJ, 3MF, STEP, STP
                </p>
              </>
            )}
          </div>
        </div>

        {/* Options */}
        {file && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Material Selection */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Droplet className="w-5 h-5 text-primary-500" />
                Select Material
              </h3>
              <div className="space-y-3">
                {MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => handleMaterialChange(mat.id)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedMaterial === mat.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{mat.name}</span>
                      <span className="text-primary-600 font-semibold">${mat.price.toFixed(2)}/cm³</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{mat.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Ruler className="w-5 h-5 text-primary-500" />
                Print Settings
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Infill Density: {infill}%
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={infill}
                    onChange={(e) => handleInfillChange(Number(e.target.value))}
                    className="w-full accent-primary-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Light (10%)</span>
                    <span>Strong (100%)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {
                        setQuantity(Math.max(1, quantity - 1));
                        calculatePrice(file.size);
                      }}
                      className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-xl font-medium w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => {
                        setQuantity(quantity + 1);
                        calculatePrice(file.size);
                      }}
                      className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pricing & Add to Cart */}
        {estimatedPrice !== null && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500">Estimated Price</p>
                <p className="text-3xl font-bold text-primary-600">${estimatedPrice.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>3-5 business days</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Free shipping on orders over $50</span>
              <CheckCircle className="w-4 h-4 text-green-500 ml-4" />
              <span>Quality guarantee</span>
            </div>

            <button
              onClick={() => {
                // Add custom item to cart
                const { useCartStore } = require('@/store/cart');
                const addItem = useCartStore.getState().addItem;
                addItem({
                  id: `custom-${Date.now()}`,
                  name: `Custom Print (${file?.name})`,
                  price: estimatedPrice,
                  quantity,
                  image: 'https://images.unsplash.com/photo-1631545806609-e9bb79b4d41e?w=600',
                  material: MATERIALS.find((m) => m.id === selectedMaterial)?.name,
                  customFile: file?.name,
                });
                window.location.href = '/cart';
              }}
              className="btn-primary w-full text-lg"
            >
              Add to Cart
            </button>
          </div>
        )}

        {/* Help Text */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-2">Need help with your design?</h3>
          <p className="text-sm text-gray-600 mb-4">
            We offer free design reviews for all custom prints. Our team will check your file 
            for printability and suggest improvements if needed.
          </p>
          <Link href="/contact" className="text-primary-600 font-medium text-sm hover:text-primary-700">
            Contact our design team →
          </Link>
        </div>
      </div>
    </div>
  );
}