# Database Design Documentation

## Overview
The database design for Splace ensures efficient storage and retrieval of data while maintaining data integrity and supporting scalability. It uses a relational schema with PostgreSQL as the primary database.

## Key Tables
1. **Users Table:**
   - Stores user information, including authentication details and KYC verification status.
   - Columns:
     - `id`: Primary key.
     - `username`: Unique identifier.
     - `email`: Unique, indexed for fast lookup.
     - `kyc_status`: Enum (`Pending`, `Verified`).

2. **Products Table:**
   - Stores product listings and their metadata.
   - Columns:
     - `id`: Primary key.
     - `seller_id`: Foreign key referencing `Users`.
     - `title`, `description`, `price`, `condition_grade`.
     - `created_at`: Timestamp.

3. **Transactions Table:**
   - Tracks escrow payments and transaction status.
   - Columns:
     - `id`: Primary key.
     - `buyer_id`, `seller_id`: Foreign keys referencing `Users`.
     - `product_id`: Foreign key referencing `Products`.
     - `status`: Enum (`Pending`, `Completed`, `Refunded`).

4. **Reviews Table:**
   - Allows buyers to leave reviews for sellers.
   - Columns:
     - `id`: Primary key.
     - `user_id`: Foreign key referencing `Users`.
     - `product_id`: Foreign key referencing `Products`.
     - `rating`, `review`.

## Relationships
- **Users**: 1-to-many with **Products** (a seller can list multiple products).
- **Transactions**: Many-to-1 with **Users** (a buyer and seller per transaction).
- **Reviews**: Many-to-1 with **Products**.

