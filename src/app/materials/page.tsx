import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { materials } from '@/data/products';

export default function MaterialsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900">3D Printing Materials</h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            We offer a variety of materials to match your project&apos;s needs. 
            From durable plastics to high-detail resins, find the perfect material for your print.
          </p>
        </div>
      </div>

      {/* Materials Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {materials.map((mat) => (
            <div key={mat.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{mat.name}</h2>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                      mat.price === 'Low' ? 'bg-green-100 text-green-700' :
                      mat.price === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {mat.price} cost
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{mat.description}</p>

                {/* Properties */}
                <div className="space-y-3">
                  {mat.id === 'pla' && (
                    <>
                      <Property label="Strength" value="High" />
                      <Property label="Flexibility" value="Low" />
                      <Property label="Heat Resistance" value="Low (~60°C)" />
                      <Property label="Detail Resolution" value="Good" />
                      <Property label="Surface Finish" value="Matte" />
                    </>
                  )}
                  {mat.id === 'abs' && (
                    <>
                      <Property label="Strength" value="Very High" />
                      <Property label="Flexibility" value="Medium" />
                      <Property label="Heat Resistance" value="High (~100°C)" />
                      <Property label="Detail Resolution" value="Good" />
                      <Property label="Surface Finish" value="Glossy" />
                    </>
                  )}
                  {mat.id === 'resin' && (
                    <>
                      <Property label="Strength" value="Medium" />
                      <Property label="Flexibility" value="Low" />
                      <Property label="Heat Resistance" value="Medium (~80°C)" />
                      <Property label="Detail Resolution" value="Excellent" />
                      <Property label="Surface Finish" value="Smooth/Shiny" />
                    </>
                  )}
                  {mat.id === 'tpu' && (
                    <>
                      <Property label="Strength" value="Medium" />
                      <Property label="Flexibility" value="Very High" />
                      <Property label="Heat Resistance" value="Low (~70°C)" />
                      <Property label="Detail Resolution" value="Good" />
                      <Property label="Surface Finish" value="Matte/Rubbery" />
                    </>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                <Link 
                  href={`/custom?material=${mat.id}`}
                  className="text-primary-600 font-medium hover:text-primary-700"
                >
                  Print with {mat.name} →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Material Comparison</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Material</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Strength</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Flexibility</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Detail</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Price</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">PLA</td>
                    <td className="px-6 py-4 text-center"><Rating value={4} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={2} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={3} /></td>
                    <td className="px-6 py-4 text-center text-green-600 font-medium">$</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Prototypes, cosplay, decorative</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">ABS</td>
                    <td className="px-6 py-4 text-center"><Rating value={5} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={3} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={4} /></td>
                    <td className="px-6 py-4 text-center text-yellow-600 font-medium">$$</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Functional parts, mechanical</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Resin</td>
                    <td className="px-6 py-4 text-center"><Rating value={3} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={1} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={5} /></td>
                    <td className="px-6 py-4 text-center text-orange-600 font-medium">$$$</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Miniatures, jewelry, dental</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">TPU</td>
                    <td className="px-6 py-4 text-center"><Rating value={3} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={5} /></td>
                    <td className="px-6 py-4 text-center"><Rating value={3} /></td>
                    <td className="px-6 py-4 text-center text-yellow-600 font-medium">$$</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Cases, seals, flexible parts</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Property({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  );
}

function Rating({ value }: { value: number }) {
  return (
    <div className="flex items-center justify-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full ${
            i <= value ? 'bg-primary-500' : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
}