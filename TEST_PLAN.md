# Test Plan - Psynth QA Assessment

## 1. Scope
This test plan covers the End-to-End (E2E) testing of the **Swag Labs** (SauceDemo) e-commerce application. The primary focus is to verify the core user journeys for a standard user, ensure robust error handling for invalid scenarios, and validate behavior across different user types provided.

**In Scope:**
- **Authentication:** Login (valid/invalid/locked), Logout.
- **Inventory:** Product listing, Sorting (basic check), Adding/Removing items.
- **Cart:** Verifying items in cart.
- **Checkout:** Complete flow from cart to order completion.
- **User Personas:** `standard_user`, `locked_out_user`, and `problem_user`.

## 2. Test Cases

### Happy Path (Standard User)
| ID | Title | Priority | Description |
|----|-------|----------|-------------|
| TC01 | Login - Success | High | Verify `standard_user` can login with valid credentials. |
| TC02 | Inventory - Add to Cart | High | Verify user can add a product to the cart and badge count updates. |
| TC03 | Inventory - Remove from Cart | Medium | Verify user can remove a product from the inventory page. |
| TC04 | Cart - View Items | High | Verify added items appear correctly in the cart page. |
| TC05 | Checkout - Step 1 (Info) | High | Verify user can proceed from Cart to Checkout and fill Information. |
| TC06 | Checkout - Complete Order | Critical | Verify user can complete the purchase and see the "Thank You" message. |
| TC07 | Logout | Low | Verify user can logout and return to the login screen. |

### Negative / Edge Cases
| ID | Title | Priority | Description |
|----|-------|----------|-------------|
| TC08 | Login - Invalid Credentials | High | Verify error message appears for incorrect username/password. |
| TC09 | Login - Locked Out User | Medium | Verify `locked_out_user` receives specific error message. |
| TC10 | Checkout - Missing Information | Medium | Verify error message when trying to continue checkout without Postal Code. |
| TC11 | Cart - Empty Checkout | Low | Verify behavior when trying to checkout with an empty cart (if applicable). |

### Cross-User Scenarios
| ID | Title | Priority | Description |
|----|-------|----------|-------------|
| TC12 | Problem User - Broken Images | Medium | Verify that `problem_user` sees broken product images (src match). |
| TC13 | Problem User - Checkout Error | Medium | Verify that `problem_user` cannot complete checkout due to Last Name input error. |

## 3. Out of Scope
- **Performance Testing:** Load testing or stress testing is excluded given the scope and toolset.
- **Visual Regression:** Pixel-perfect visual comparison is excluded, though functional visual checks (like broken images) are included.
- **Mobile Responsiveness:** Tests will focus on Desktop viewport sizes.
- **API Testing:** Focus is strictly on the Frontend/UI layer.

## 4. Risk Assessment
- **Application Stability:** The `problem_user` and `performance_glitch_user` are designed to be unstable. Tests involving these users might be flaky if not handled with specific assertions.
- **Selector Fragility:** If the application updates its DOM structure without maintaining `data-test` attributes, tests will break.
- **Third-Party Dependencies:** The demo app is hosted by SauceLabs; downtime is a risk.
