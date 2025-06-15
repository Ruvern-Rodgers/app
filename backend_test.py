import requests
import sys
import json

class BozzaBrandsAPITester:
    def __init__(self, base_url):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status=200, data=None, validation_func=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            else:
                raise ValueError(f"Unsupported method: {method}")

            status_success = response.status_code == expected_status
            
            # Try to parse JSON response
            try:
                response_data = response.json()
            except:
                response_data = response.text
                
            # Run custom validation if provided
            validation_success = True
            validation_message = ""
            if validation_func and status_success:
                validation_success, validation_message = validation_func(response_data)
            
            success = status_success and validation_success
            
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                if validation_message:
                    print(f"   {validation_message}")
            else:
                if not status_success:
                    print(f"❌ Failed - Expected status {expected_status}, got {response.status_code}")
                if not validation_success:
                    print(f"❌ Failed - {validation_message}")
            
            # Store test result
            self.test_results.append({
                "name": name,
                "success": success,
                "status_code": response.status_code,
                "expected_status": expected_status,
                "validation_message": validation_message
            })
            
            return success, response_data

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                "name": name,
                "success": False,
                "error": str(e)
            })
            return False, None

    def print_summary(self):
        """Print a summary of all test results"""
        print("\n" + "="*50)
        print(f"📊 TEST SUMMARY: {self.tests_passed}/{self.tests_run} tests passed")
        print("="*50)
        
        # Print failed tests
        failed_tests = [test for test in self.test_results if not test["success"]]
        if failed_tests:
            print("\n❌ FAILED TESTS:")
            for test in failed_tests:
                if "error" in test:
                    print(f"  - {test['name']}: {test['error']}")
                else:
                    print(f"  - {test['name']}: Expected status {test['expected_status']}, got {test['status_code']}")
                    if test.get("validation_message"):
                        print(f"    {test['validation_message']}")
        
        print("\n")
        return self.tests_passed == self.tests_run

def main():
    # Get the backend URL from the frontend .env file
    base_url = "https://c103bcc8-8965-4f24-953f-d04d4e156c5f.preview.emergentagent.com/api"
    
    print(f"Testing Bozza Brands API at: {base_url}")
    tester = BozzaBrandsAPITester(base_url)
    
    # Test 1: Welcome message
    tester.run_test(
        "Welcome Message", 
        "GET", 
        "",
        validation_func=lambda data: (
            isinstance(data, dict) and "message" in data,
            f"Response contains welcome message: {data.get('message', 'No message found')}"
        )
    )
    
    # Test 2: Get all services
    success, services_data = tester.run_test(
        "Get All Services", 
        "GET", 
        "services",
        validation_func=lambda data: (
            isinstance(data, list) and len(data) == 4,
            f"Found {len(data) if isinstance(data, list) else 0} services (expected 4)"
        )
    )
    
    # Test 3-6: Get individual services
    service_types = ["it_managed", "social_media", "web_design", "event_management"]
    for service_type in service_types:
        tester.run_test(
            f"Get {service_type.replace('_', ' ').title()} Service", 
            "GET", 
            f"services/{service_type}",
            validation_func=lambda data, stype=service_type: (
                isinstance(data, dict) and data.get("type") == stype,
                f"Service type matches: {data.get('type', 'No type found')}"
            )
        )
        
        # Additional validation for IT managed service (should have 3 packages)
        if service_type == "it_managed":
            tester.run_test(
                "IT Managed Service Has 3 Packages", 
                "GET", 
                "services/it_managed",
                validation_func=lambda data: (
                    isinstance(data, dict) and "packages" in data and len(data["packages"]) == 3,
                    f"IT Managed service has {len(data.get('packages', [])) if isinstance(data, dict) and 'packages' in data else 0} packages (expected 3)"
                )
            )
    
    # Test 7: Get company stats
    tester.run_test(
        "Get Company Stats", 
        "GET", 
        "stats",
        validation_func=lambda data: (
            isinstance(data, dict) and "experience_years" in data and "clients_served" in data,
            f"Stats include experience_years: {data.get('experience_years', 'Not found')} and clients_served: {data.get('clients_served', 'Not found')}"
        )
    )
    
    # Test 8: Get about information
    tester.run_test(
        "Get About Information", 
        "GET", 
        "about",
        validation_func=lambda data: (
            isinstance(data, dict) and "mission" in data and "vision" in data and "values" in data,
            f"About info includes mission, vision, and {len(data.get('values', [])) if isinstance(data, dict) and 'values' in data else 0} values"
        )
    )
    
    # Test 9: Submit contact form
    contact_data = {
        "name": "Test User",
        "email": "test@example.com",
        "phone": "1234567890",
        "company": "Test Company",
        "service_type": "it_managed",
        "business_size": "small_business",
        "message": "This is a test message from the API test script."
    }
    
    tester.run_test(
        "Submit Contact Form", 
        "POST", 
        "contact",
        data=contact_data,
        validation_func=lambda data: (
            isinstance(data, dict) and "id" in data and data.get("name") == contact_data["name"],
            f"Contact submission successful with ID: {data.get('id', 'No ID found')}"
        )
    )
    
    # Print summary
    all_passed = tester.print_summary()
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())