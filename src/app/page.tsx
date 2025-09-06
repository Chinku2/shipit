import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  Truck,
  Star,
  ArrowRight,
  Package,
  Smartphone,
  Home as HomeIcon,
  Book,
  Gamepad2,
  Shirt,
  Gift,
  Zap
} from "lucide-react";

export default function Home() {
  const categories = [
    { name: "Electronics", icon: Smartphone, color: "bg-blue-50 hover:bg-blue-100" },
    { name: "Home & Garden", icon: HomeIcon, color: "bg-green-50 hover:bg-green-100" },
    { name: "Books", icon: Book, color: "bg-purple-50 hover:bg-purple-100" },
    { name: "Gaming", icon: Gamepad2, color: "bg-red-50 hover:bg-red-100" },
    { name: "Fashion", icon: Shirt, color: "bg-pink-50 hover:bg-pink-100" },
    { name: "Gifts", icon: Gift, color: "bg-yellow-50 hover:bg-yellow-100" },
  ];

  const deals = [
    { title: "Lightning Deal", discount: "40% off", product: "Wireless Headphones", originalPrice: "$99", salePrice: "$59", rating: 4.5, reviews: 1024 },
    { title: "Daily Deal", discount: "25% off", product: "Smart Watch", originalPrice: "$199", salePrice: "$149", rating: 4.3, reviews: 856 },
    { title: "Special Offer", discount: "30% off", product: "Bluetooth Speaker", originalPrice: "$79", salePrice: "$55", rating: 4.7, reviews: 2134 },
    { title: "Flash Sale", discount: "50% off", product: "Phone Case", originalPrice: "$29", salePrice: "$14", rating: 4.2, reviews: 412 },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-secondary text-secondary-foreground">
        {/* Top bar */}
        <div className="bg-secondary/90 py-2 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span>Deliver to Your Location</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Hello, Sign in</span>
              <span>Returns & Orders</span>
              <span>Cart</span>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="py-4 px-4">
          <div className="max-w-7xl mx-auto flex items-center space-x-6">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-white">Ship It</span>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-3xl mx-8">
              <div className="flex">
                <select className="bg-gray-100 border border-r-0 rounded-l-md px-3 py-2 text-sm text-gray-700">
                  <option>All</option>
                  <option>Electronics</option>
                  <option>Books</option>
                  <option>Home</option>
                </select>
                <Input
                  className="flex-1 rounded-none border-l-0 border-r-0 focus:ring-2 focus:ring-primary"
                  placeholder="Search Ship It"
                />
                <Button className="rounded-l-none bg-primary hover:bg-primary/90">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-1 text-white">
                <User className="h-5 w-5" />
                <span className="text-sm">Account</span>
              </div>
              <div className="flex items-center space-x-1 text-white">
                <Truck className="h-5 w-5" />
                <span className="text-sm">Orders</span>
              </div>
              <div className="flex items-center space-x-1 text-white relative">
                <ShoppingCart className="h-6 w-6" />
                <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">3</Badge>
                <span className="text-sm">Cart</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-secondary/80 py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center space-x-6 text-sm text-white">
            <div className="flex items-center space-x-1">
              <Menu className="h-4 w-4" />
              <span>All</span>
            </div>
            <span>Today's Deals</span>
            <span>Customer Service</span>
            <span>Registry</span>
            <span>Gift Cards</span>
            <span>Sell</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Ship It - Your Everything Store
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Millions of products. Fast, free delivery. Start shopping today.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card key={category.name} className={`cursor-pointer transition-all hover:shadow-md ${category.color}`}>
                <CardContent className="p-6 text-center">
                  <category.icon className="h-12 w-12 mx-auto mb-3 text-gray-700" />
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Lightning Deals */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Zap className="h-6 w-6 text-yellow-500 mr-2" />
            <h2 className="text-2xl font-bold">Lightning Deals</h2>
            <Badge className="ml-3 bg-red-500">Limited Time</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deals.map((deal, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant="destructive">{deal.discount}</Badge>
                    <span className="text-sm text-red-600 font-semibold">{deal.title}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-square bg-gray-100 rounded-md mb-3 flex items-center justify-center">
                    <Package className="h-16 w-16 text-gray-400" />
                  </div>
                  <h3 className="font-semibold mb-2">{deal.product}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < Math.floor(deal.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({deal.reviews})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-red-600">{deal.salePrice}</span>
                    <span className="text-sm text-gray-500 line-through">{deal.originalPrice}</span>
                  </div>
                  <Button className="w-full mt-3 bg-primary hover:bg-primary/90">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recommended */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Recommended for You</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(12)].map((_, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="aspect-square bg-gray-100 rounded-md mb-3 flex items-center justify-center">
                    <Package className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-sm font-medium mb-1">Product {index + 1}</h3>
                  <div className="flex items-center mb-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <span className="text-lg font-bold">${(Math.random() * 100 + 10).toFixed(2)}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-semibold text-white mb-4">Get to Know Us</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li><a href="#" className="hover:text-white">Careers</a></li>
                  <li><a href="#" className="hover:text-white">Blog</a></li>
                  <li><a href="#" className="hover:text-white">About Ship It</a></li>
                  <li><a href="#" className="hover:text-white">Investor Relations</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Make Money with Us</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li><a href="#" className="hover:text-white">Sell products on Ship It</a></li>
                  <li><a href="#" className="hover:text-white">Sell on Ship It Business</a></li>
                  <li><a href="#" className="hover:text-white">Become an Affiliate</a></li>
                  <li><a href="#" className="hover:text-white">Advertise Your Products</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Ship It Payment Products</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li><a href="#" className="hover:text-white">Ship It Business Card</a></li>
                  <li><a href="#" className="hover:text-white">Shop with Points</a></li>
                  <li><a href="#" className="hover:text-white">Reload Your Balance</a></li>
                  <li><a href="#" className="hover:text-white">Ship It Currency Converter</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Let Us Help You</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li><a href="#" className="hover:text-white">Your Account</a></li>
                  <li><a href="#" className="hover:text-white">Your Orders</a></li>
                  <li><a href="#" className="hover:text-white">Shipping Rates & Policies</a></li>
                  <li><a href="#" className="hover:text-white">Returns & Replacements</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <Separator className="border-gray-600" />

        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Package className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-white">Ship It</span>
            </div>
            <div className="flex justify-center space-x-6 text-sm text-gray-300 mb-4">
              <a href="#" className="hover:text-white">Conditions of Use</a>
              <a href="#" className="hover:text-white">Privacy Notice</a>
              <a href="#" className="hover:text-white">Your Ads Privacy Choices</a>
            </div>
            <p className="text-sm text-gray-400">© 2025, Ship It, Inc. or its affiliates</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
