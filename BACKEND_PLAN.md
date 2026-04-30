# ALTITUDE Backend Plan

This document is the roadmap for building the backend API for the ALTITUDE e-commerce store.

The goal is to replace the current local TypeScript frontend data with a real ASP.NET Core Web API backend using .NET 8, SQL Server, Entity Framework Core, JWT authentication, Swagger, and a clean layered architecture.

## Repository Plan

The frontend has already been pushed to GitHub as:

```text
altitude_site
```

The backend should be built in a separate folder and later pushed to its own GitHub repository.

Recommended repository names:

```text
altitude_site       # Existing Next.js customer frontend
altitude_api        # New ASP.NET Core backend API
altitude_admin      # Future admin dashboard frontend
```

This separation is a good professional setup because each project has a clear job:

- `altitude_site`: customer-facing storefront.
- `altitude_api`: backend API, database, authentication, business logic.
- `altitude_admin`: future dashboard for admins to manage products, orders, customers, reviews, and promo codes.

The backend folder can be created beside the frontend folder, for example:

```text
D:\DUMB\
  altitude_site\
  altitude_api\
  altitude_admin\
```

The backend should not be created inside the frontend repo if the goal is to publish it as a separate GitHub repository.

## 1. Project Understanding

ALTITUDE is a premium e-commerce platform for tall women. The store sells clothes designed for women around 173 cm and above.

The frontend already exists using:

- Next.js
- React
- TypeScript
- Local TypeScript data files

The backend will be responsible for:

- Storing products, categories, stock, users, carts, wishlists, orders, reviews, promo codes, size guide data, and size quiz data.
- Authenticating customers and admins using JWT.
- Protecting admin-only actions with role-based authorization.
- Returning consistent API responses to the frontend.
- Using SQL Server as the database.
- Using Entity Framework Core to read and write database data.
- Exposing two Swagger/OpenAPI documents:
  - Client API documentation
  - Admin API documentation

The high-level request flow will look like this:

```text
Frontend Next.js
        ↓
ASP.NET Core API Controllers
        ↓
Application Services
        ↓
Infrastructure / Entity Framework Core
        ↓
SQL Server Database
```

The important idea:

- Controllers receive HTTP requests.
- Services contain business logic.
- Entity Framework Core saves and loads data.
- SQL Server stores the real data.

## 2. MVP Scope

The MVP should make the frontend usable with real backend data.

### Phase 1 MVP

- Register
- Login
- JWT authentication
- Roles: Customer and Admin
- Products
- Categories
- Product stock by size and color
- Cart
- Wishlist
- Reviews
- Promo codes
- Orders
- Size guide
- Size quiz

### Later Improvements

- Payment gateway
- Email confirmation
- Admin dashboard UI
- Real product image upload
- Inventory history
- Advanced analytics
- Localized Arabic and English support
- Persistent cart and wishlist

## 3. Database Design

We will use SQL Server.

### Main Tables

```text
Users
Roles
UserRoles

Categories
Products
ProductSizeColorStocks

Carts
CartItems

Wishlists
WishlistItems

Orders
OrderItems

Reviews
PromoCodes

SizeGuides
SizeQuizQuestions
SizeQuizOptions

Collections
CollectionProducts

LookbookItems
LookbookItemProducts
```

### Core Relationships

A `User` can have:

- One cart
- One wishlist
- Many orders
- Many reviews
- One or more roles

A `Product` belongs to:

- One category
- Many stock rows
- Many reviews
- Many order items
- Many cart items
- Many wishlist items

A `ProductSizeColorStock` represents inventory for a product variation.

Example:

```text
Product: Studio Blazer
Size: M
Color: Black
StockQuantity: 12
```

This is better than storing stock as JSON because SQL Server can filter and query it properly.

## 4. Product Data Conversion

The current frontend product shape is:

```ts
type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  category: string;
  sizes: string[];
  stock: Record<string, number>;
};
```

The backend database version should split this into proper relational tables.

### Products Table

```text
Id
Name
Description
Price
OldPrice
Badge
CategoryId
IsActive
CreatedAt
UpdatedAt
```

### ProductSizeColorStocks Table

```text
Id
ProductId
Size
Color
StockQuantity
Sku
```

### Example Conversion

Frontend:

```ts
{
  id: 1,
  name: "The Elonge Coat",
  price: 485,
  category: "Outerwear",
  sizes: ["XS", "S", "M"],
  stock: { XS: 8, S: 12, M: 3 }
}
```

Backend:

`Products`

```text
Id: 1
Name: The Elonge Coat
Price: 485
CategoryId: OuterwearId
```

`ProductSizeColorStocks`

```text
ProductId | Size | Color   | StockQuantity
1         | XS   | Default | 8
1         | S    | Default | 12
1         | M    | Default | 3
```

## 5. Important Indexes

Indexes help SQL Server find data faster.

Recommended indexes:

```text
Products.CategoryId
Products.Name
Products.Price
ProductSizeColorStocks.ProductId
ProductSizeColorStocks.Size
ProductSizeColorStocks.Color
CartItems.CartId
WishlistItems.WishlistId
Orders.UserId
Reviews.ProductId
PromoCodes.Code
```

## 6. API Response Format

All successful responses should follow this shape:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

All error responses should follow this shape:

```json
{
  "success": false,
  "message": "Something went wrong",
  "errors": []
}
```

This makes the frontend easier to build because it can expect the same response structure from every endpoint.

## 7. API Endpoint List

Swagger should be split into two documents:

```text
Client API Swagger: /swagger/client/swagger.json
Admin API Swagger:  /swagger/admin/swagger.json
```

In the Swagger UI, we should be able to switch between:

```text
ALTITUDE Client API
ALTITUDE Admin API
```

Client Swagger should include customer-facing endpoints only.

Admin Swagger should include admin-only management endpoints only.

### Authentication

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

### Users

```text
GET    /api/users/me
```

Admin users:

```text
GET    /api/admin/users
GET    /api/admin/users/{id}
```

### Products

Client products:

```text
GET    /api/products
GET    /api/products/{id}
```

Admin products:

```text
POST   /api/admin/products
PUT    /api/admin/products/{id}
DELETE /api/admin/products/{id}
POST   /api/admin/products/{id}/stock
PUT    /api/admin/products/{id}/stock/{stockId}
DELETE /api/admin/products/{id}/stock/{stockId}
```

Product list query examples:

```text
/api/products?page=1&pageSize=12
/api/products?search=blazer
/api/products?category=Dresses
/api/products?size=M
/api/products?badge=Sale
/api/products?minPrice=100&maxPrice=500
/api/products?inStock=true
/api/products?sortBy=price&sortDirection=asc
```

Supported product filters:

- Page
- Page size
- Search
- Category
- Size
- Badge
- Minimum price
- Maximum price
- In-stock only
- Sort field
- Sort direction

### Categories

Client categories:

```text
GET    /api/categories
```

Admin categories:

```text
POST   /api/admin/categories
PUT    /api/admin/categories/{id}
DELETE /api/admin/categories/{id}
```

### Cart

```text
GET    /api/cart
POST   /api/cart/items
PUT    /api/cart/items/{itemId}
DELETE /api/cart/items/{itemId}
DELETE /api/cart
POST   /api/cart/apply-promo
```

### Wishlist

```text
GET    /api/wishlist
POST   /api/wishlist/items
DELETE /api/wishlist/items/{productId}
```

### Reviews

Client reviews:

```text
GET    /api/products/{productId}/reviews
POST   /api/products/{productId}/reviews
```

Admin reviews:

```text
DELETE /api/admin/reviews/{reviewId}
```

### Orders

Client orders:

```text
POST   /api/orders
GET    /api/orders
GET    /api/orders/{id}
```

Admin orders:

```text
GET    /api/admin/orders
PUT    /api/admin/orders/{id}/status
```

### Promo Codes

```text
GET    /api/admin/promo-codes
POST   /api/admin/promo-codes
PUT    /api/admin/promo-codes/{id}
DELETE /api/admin/promo-codes/{id}
```

### Size Guide

Client size guide:

```text
GET    /api/size-guide
```

Admin size guide:

```text
POST   /api/admin/size-guide
PUT    /api/admin/size-guide/{id}
DELETE /api/admin/size-guide/{id}
```

### Size Quiz

Client size quiz:

```text
GET    /api/size-quiz/questions
POST   /api/size-quiz/submit
```

Admin size quiz:

```text
POST   /api/admin/size-quiz/questions
PUT    /api/admin/size-quiz/questions/{id}
DELETE /api/admin/size-quiz/questions/{id}
```

### Collections

Client collections:

```text
GET    /api/collections
GET    /api/collections/{id}
```

Admin collections:

```text
POST   /api/admin/collections
PUT    /api/admin/collections/{id}
DELETE /api/admin/collections/{id}
```

### Lookbook

Client lookbook:

```text
GET    /api/lookbook
GET    /api/lookbook/{id}
```

Admin lookbook:

```text
POST   /api/admin/lookbook
PUT    /api/admin/lookbook/{id}
DELETE /api/admin/lookbook/{id}
```

## 8. Folder Structure

We will create this backend structure:

```text
src/
  ALTITUDE.Api/
    Controllers/
      AuthController.cs
      ProductsController.cs
      CartController.cs
      WishlistController.cs
      OrdersController.cs
      ReviewsController.cs
      SizeGuideController.cs
      SizeQuizController.cs
      Admin/
        AdminProductsController.cs
        AdminOrdersController.cs
        AdminCategoriesController.cs
        AdminPromoCodesController.cs
        AdminSizeGuideController.cs
        AdminSizeQuizController.cs
    Middleware/
      ExceptionHandlingMiddleware.cs
    Program.cs
    appsettings.json

  ALTITUDE.Application/
    Common/
      ApiResponse.cs
      PagedResult.cs
      Result.cs
    DTOs/
      Auth/
      Products/
      Cart/
      Wishlist/
      Orders/
      Reviews/
      SizeGuide/
      SizeQuiz/
    Interfaces/
      IAuthService.cs
      IProductService.cs
      ICartService.cs
      IWishlistService.cs
      IOrderService.cs
    Services/
      AuthService.cs
      ProductService.cs
      CartService.cs
      WishlistService.cs
      OrderService.cs
    Validators/

  ALTITUDE.Domain/
    Entities/
      User.cs
      Role.cs
      Product.cs
      Category.cs
      ProductSizeColorStock.cs
      Cart.cs
      CartItem.cs
      Wishlist.cs
      WishlistItem.cs
      Order.cs
      OrderItem.cs
      Review.cs
      PromoCode.cs
      SizeGuide.cs
      SizeQuizQuestion.cs
      SizeQuizOption.cs
      Collection.cs
      LookbookItem.cs
    Enums/
      UserRole.cs
      OrderStatus.cs
      ProductBadge.cs

  ALTITUDE.Infrastructure/
    Data/
      AppDbContext.cs
      DbSeeder.cs
    Configurations/
      ProductConfiguration.cs
      UserConfiguration.cs
      OrderConfiguration.cs
    Repositories/
      GenericRepository.cs
      ProductRepository.cs
    Migrations/
```

## 9. Why Each Project Exists

### ALTITUDE.Api

This is the entry point of the backend.

It contains:

- Controllers
- Middleware
- Program.cs
- API configuration
- Swagger configuration
- Separate Swagger documents for Client and Admin APIs
- Authentication setup

Controllers should stay simple. They receive requests, call services, and return responses.

### ALTITUDE.Application

This contains the business logic.

Examples:

- Registering a user
- Logging in
- Calculating cart totals
- Applying promo codes
- Creating an order from a cart
- Returning paginated products

It also contains DTOs, which are request and response models used by the API.

### ALTITUDE.Domain

This contains the core business objects.

Examples:

- User
- Product
- Order
- Cart
- Review

These are the database-related entities that describe the real things in the app.

### ALTITUDE.Infrastructure

This contains database and external-service code.

Examples:

- Entity Framework Core DbContext
- Entity configurations
- Repositories
- Migrations
- Seed data

## 10. Implementation Steps

We will build the backend in this order:

1. Create the .NET solution and projects.
2. Add project references.
3. Install NuGet packages.
4. Create domain entities.
5. Create `AppDbContext`.
6. Configure entity relationships.
7. Add SQL Server connection string.
8. Add migrations.
9. Seed roles, admin user, categories, products, size guide, and promo codes.
10. Add shared API response models.
11. Add centralized exception handling middleware.
12. Add JWT settings and authentication.
13. Build register, login, and profile APIs.
14. Build product listing with pagination, filtering, and sorting.
15. Build admin product management.
16. Build cart APIs.
17. Build wishlist APIs.
18. Build review APIs.
19. Build order APIs.
20. Build size guide and quiz APIs.
21. Add Swagger JWT support.
22. Add separate Swagger documents for Client and Admin APIs.
23. Test APIs with Swagger.
24. Test APIs with Postman.
25. Connect the frontend to the backend.

## 11. Recommended MVP Build Order

To keep the work manageable, we will first make the frontend able to load products from the backend.

Recommended first path:

```text
Solution setup
→ Domain entities
→ DbContext
→ Seed products/categories
→ Product API
→ Auth
→ Cart/Wishlist
→ Orders
→ Admin
```

## 12. Beginner Notes

Do not worry if the structure feels large at first.

The purpose of the layers is separation:

- Entity: database object.
- DTO: data sent to or returned from the API.
- Controller: HTTP endpoint.
- Service: business logic.
- DbContext: database access through Entity Framework Core.
- Migration: database version/change.
- Middleware: code that runs before or after requests.
- JWT: login token.
- Role authorization: protects admin endpoints.

## 13. Step-by-Step Build Order Requested

The implementation will follow these steps:

1. Create the .NET solution and projects.
2. Create Domain entities.
3. Create SQL Server DbContext and Entity Framework configurations.
4. Create migrations and seed initial data.
5. Create authentication APIs:
   - Register
   - Login
   - Get current user profile
6. Create product APIs:
   - Get all products with pagination, search, filter, and sorting
   - Get product by id
   - Create product
   - Update product
   - Delete product
   - Manage product stock by size
7. Create cart APIs:
   - Get my cart
   - Add item to cart
   - Update item quantity
   - Remove item from cart
   - Clear cart
   - Apply promo code
8. Create wishlist APIs:
   - Get my wishlist
   - Add product to wishlist
   - Remove product from wishlist
9. Create review APIs:
   - Get reviews for product
   - Add review
   - Delete review as admin
10. Create order APIs:
    - Create order from cart
    - Get my orders
    - Get order details
    - Admin update order status
11. Create size guide and size quiz APIs.
12. Add Swagger documentation and example requests/responses.
13. Show how to test all APIs using Postman.

## 14. Swagger Documentation Plan

The backend should have two Swagger documents.

### Client Swagger

This is for customer-facing features used by the Next.js storefront.

It should include:

- Authentication
- Product browsing
- Category browsing
- Cart
- Wishlist
- Reviews
- Orders
- Size guide
- Size quiz
- Collections
- Lookbook

Swagger document name:

```text
client
```

Swagger title:

```text
ALTITUDE Client API
```

### Admin Swagger

This is for admin-only management features used later by the admin dashboard.

It should include:

- Admin product management
- Admin stock management
- Admin category management
- Admin promo code management
- Admin order management
- Admin customer viewing
- Admin review moderation
- Admin size guide management
- Admin size quiz management
- Admin collection management
- Admin lookbook management

Swagger document name:

```text
admin
```

Swagger title:

```text
ALTITUDE Admin API
```

### How We Will Split Swagger

In ASP.NET Core, we can use Swagger document names and controller grouping.

Each controller will specify its API group:

```csharp
[ApiExplorerSettings(GroupName = "client")]
```

or:

```csharp
[ApiExplorerSettings(GroupName = "admin")]
```

Then Swagger will be configured in `Program.cs` with two documents:

```csharp
options.SwaggerDoc("client", new OpenApiInfo
{
    Title = "ALTITUDE Client API",
    Version = "v1"
});

options.SwaggerDoc("admin", new OpenApiInfo
{
    Title = "ALTITUDE Admin API",
    Version = "v1"
});
```

The Swagger UI will show both documents:

```csharp
app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/swagger/client/swagger.json", "ALTITUDE Client API");
    options.SwaggerEndpoint("/swagger/admin/swagger.json", "ALTITUDE Admin API");
});
```

This allows you to switch between Client and Admin documentation from the Swagger UI dropdown.
