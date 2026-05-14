import Link from 'next/link';
import { Upload, Printer, Truck, CheckCircle, ArrowRight, Clock, Shield, Award } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">How It Works</h1>
          <p className="text-xl text-primary-100">
            From design to delivery in 4 simple steps
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {/* Step 1 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-2xl font-bold">
                1
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Upload className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Upload Your Design</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Upload your 3D model file in STL, OBJ, or 3MF format. Our system will analyze 
                your design and prepare it for printing.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Maximum file size: 100MB
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Auto-repair for common mesh issues
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Supported: STL, OBJ, 3MF, STEP
                </li>
              </ul>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-2xl font-bold">
                2
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Printer className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Choose Settings</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Select your preferred material, color, and finishing options. Our instant 
                pricing calculator shows you the exact cost before you order.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {['PLA Plastic', 'ABS Plastic', 'Resin', 'Flexible TPU', 'Wood Composite'].map((mat) => (
                  <div key={mat} className="bg-white p-3 rounded-lg border border-gray-200 text-sm text-center">
                    {mat}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-2xl font-bold">
                3
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">We Print & Quality Check</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Our advanced 3D printers bring your design to life. Every print goes through 
                a thorough quality inspection before shipping.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>3-5 days production</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-400" />
                  <span>Multi-point inspection</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 text-2xl font-bold">
                4
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Fast Delivery</h2>
              </div>
              <p className="text-gray-600 mb-4">
                Carefully packaged and shipped directly to your door. Track your order 
                every step of the way with real-time updates.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-gray-400" />
                  <span>Secure packaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-gray-400" />
                  <span>Free shipping over $50</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
          <p className="text-gray-600 mb-6">
            Upload your design and get an instant quote in seconds.
          </p>
          <Link href="/custom" className="btn-primary inline-flex items-center gap-2">
            Upload Your Design
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'What file formats do you accept?',
                a: 'We accept STL, OBJ, 3MF, STEP, and STP files. STL is the most widely supported format and works best for most prints.'
              },
              {
                q: 'How do you calculate pricing?',
                a: 'Pricing is based on the volume of material used, the material type, and the level of detail required. You can see instant pricing before ordering.'
              },
              {
                q: 'What is the typical turnaround time?',
                a: 'Most orders are produced within 3-5 business days. Complex or large prints may take longer. Rush options are available for urgent orders.'
              },
              {
                q: 'Do you offer design review?',
                a: 'Yes! We offer free design reviews for all custom prints. Our team will check your file for printability and suggest improvements.'
              },
            ].map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}