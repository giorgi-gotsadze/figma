import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section */}
          <div className="lg:w-1/2">
            <p className="text-green-600 text-sm font-medium uppercase tracking-wide mb-2">
              Premium Quality
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Fresh Organic Almonds
            </h1>
            <div className="border-2 border-gray-200 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1613758235290-d0a94c842682?w=600&h=400&fit=crop"
                alt="Almonds on a tree with green leaves"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-lg p-6 shadow-sm h-full overflow-y-auto max-h-[600px]">
              <p className="text-gray-600 mb-4">
                Our premium organic almonds are carefully selected from the finest orchards,
                ensuring exceptional quality and taste. These delicious nuts are rich in
                essential nutrients, making them a perfect snack for health-conscious
                individuals looking for a natural source of energy and nutrition.
              </p>
              <p className="text-gray-600 mb-4">
                Grown without synthetic pesticides or harmful chemicals, our almonds undergo
                rigorous quality control processes to guarantee freshness and purity. Each
                almond is hand-picked at the peak of ripeness, preserving its natural flavor
                and nutritional value. The cultivation process follows sustainable farming
                practices that protect the environment and support local ecosystems.
              </p>
              <p className="text-gray-600 mb-4">
                Almonds are renowned for their numerous health benefits. They are an excellent
                source of vitamin E, magnesium, and healthy fats that support heart health.
                Regular consumption can help maintain healthy cholesterol levels and provide
                antioxidant protection against cellular damage. The high protein content makes
                them ideal for muscle maintenance and overall body function.
              </p>
              <p className="text-gray-600 mb-4">
                Our almonds are carefully processed and packaged to retain their crunchiness
                and natural taste. Whether you enjoy them raw, roasted, or as almond butter,
                these versatile nuts can be incorporated into various recipes. From salads and
                smoothies to baked goods and savory dishes, they add a delightful nutty flavor
                and satisfying texture to any meal.
              </p>
              <p className="text-gray-600 mb-4">
                The nutritional profile of almonds is impressive. They contain fiber, protein,
                healthy monounsaturated fats, and are low in saturated fat. Almonds also provide
                important minerals like calcium, potassium, and iron, which are essential for
                maintaining strong bones and proper bodily functions. Their high antioxidant
                content helps combat oxidative stress and inflammation.
              </p>
              <p className="text-gray-600 mb-4">
                Storage is simple - keep our almonds in a cool, dry place away from direct
                sunlight to maintain their freshness. For extended shelf life, refrigeration
                is recommended. Once opened, consume within a few months for the best taste and
                nutritional benefits. Our packaging is designed to preserve freshness and make
                storage convenient.
              </p>
              <p className="text-gray-600">
                Experience the difference of truly premium almonds. Perfect for snacking,
                cooking, or creating delicious homemade almond-based treats. Our commitment to
                quality means every almond meets our high standards for taste, freshness, and
                nutritional value. Trust in our organic almonds for a healthy and delicious
                addition to your daily diet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
