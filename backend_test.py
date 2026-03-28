import requests
import sys
import json
from datetime import datetime

class ShaktiSweetsAPITester:
    def __init__(self, base_url="https://mithai-shamli.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    else:
                        print(f"   Response: {type(response_data).__name__}")
                    return True, response_data
                except:
                    print(f"   Response: Non-JSON response")
                    return True, response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_products_endpoint(self):
        """Test products endpoint"""
        success, data = self.run_test("Get Products", "GET", "products", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} products")
            if len(data) > 0:
                product = data[0]
                required_fields = ['id', 'name', 'category', 'description', 'image_url', 'price_text']
                missing_fields = [field for field in required_fields if field not in product]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in product: {missing_fields}")
                else:
                    print(f"   ✅ Product structure is correct")
                    print(f"   Sample product: {product['name']} ({product['category']})")
        return success, data

    def test_products_by_category(self):
        """Test products by category endpoint"""
        categories = ['Kaju Sweets', 'Bengali Sweets', 'Milk Sweets', 'Fried Sweets', 'Special']
        category_results = []
        
        for category in categories:
            success, data = self.run_test(f"Get Products - {category}", "GET", f"products/category/{category}", 200)
            if success:
                category_results.append((category, len(data) if isinstance(data, list) else 0))
        
        print(f"\n📊 Category breakdown:")
        for category, count in category_results:
            print(f"   {category}: {count} products")
        
        return len(category_results) > 0

    def test_testimonials_endpoint(self):
        """Test testimonials endpoint"""
        success, data = self.run_test("Get Testimonials", "GET", "testimonials", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} testimonials")
            if len(data) > 0:
                testimonial = data[0]
                required_fields = ['id', 'name', 'message', 'rating']
                missing_fields = [field for field in required_fields if field not in testimonial]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in testimonial: {missing_fields}")
                else:
                    print(f"   ✅ Testimonial structure is correct")
                    print(f"   Sample: {testimonial['name']} - {testimonial['rating']} stars")
        return success, data

    def test_festive_offers_endpoint(self):
        """Test festive offers endpoint"""
        success, data = self.run_test("Get Festive Offers", "GET", "festive-offers", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} festive offers")
            if len(data) > 0:
                offer = data[0]
                required_fields = ['id', 'title', 'description', 'festival', 'image_url']
                missing_fields = [field for field in required_fields if field not in offer]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in offer: {missing_fields}")
                else:
                    print(f"   ✅ Festive offer structure is correct")
                    print(f"   Sample: {offer['title']} ({offer['festival']})")
        return success, data

    def test_contact_post(self):
        """Test contact form submission"""
        test_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "phone": "9999999999",
            "message": "This is a test message from automated testing"
        }
        
        success, data = self.run_test("Submit Contact Form", "POST", "contact", 200, test_data)
        if success:
            if isinstance(data, dict) and 'id' in data:
                print(f"   ✅ Contact message created with ID: {data['id']}")
                return True, data['id']
            else:
                print(f"   ⚠️  Unexpected response format")
        return success, None

    def test_contact_get(self):
        """Test getting contact messages"""
        success, data = self.run_test("Get Contact Messages", "GET", "contact", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} contact messages")
            if len(data) > 0:
                message = data[0]
                required_fields = ['id', 'name', 'phone', 'timestamp']
                missing_fields = [field for field in required_fields if field not in message]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in contact message: {missing_fields}")
                else:
                    print(f"   ✅ Contact message structure is correct")
        return success, data

def main():
    print("🧪 Starting Shakti Sweets API Testing...")
    print("=" * 60)
    
    tester = ShaktiSweetsAPITester()
    
    # Test all endpoints
    print("\n📡 Testing API Endpoints...")
    
    # Root endpoint
    tester.test_root_endpoint()
    
    # Products endpoints
    tester.test_products_endpoint()
    tester.test_products_by_category()
    
    # Testimonials endpoint
    tester.test_testimonials_endpoint()
    
    # Festive offers endpoint
    tester.test_festive_offers_endpoint()
    
    # Contact endpoints
    contact_id = None
    success, contact_id = tester.test_contact_post()
    tester.test_contact_get()
    
    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All API tests passed!")
        return 0
    else:
        print(f"❌ {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())