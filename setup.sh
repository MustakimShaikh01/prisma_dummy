#!/bin/bash

# Prisma CRUD Setup Script

echo "🚀 Prisma CRUD Setup"
echo "===================="
echo ""

# Check if PostgreSQL is running
echo "⏳ Checking PostgreSQL connection..."
if psql -U postgres -h localhost -c "SELECT 1" &> /dev/null; then
    echo "✓ PostgreSQL is running"
else
    echo "✗ PostgreSQL is not running!"
    echo ""
    echo "Please start PostgreSQL:"
    echo "  macOS (Homebrew): brew services start postgresql@15"
    echo "  Linux (Ubuntu): sudo systemctl start postgresql"
    echo "  Windows: Start PostgreSQL service from Services app"
    exit 1
fi

# Create database if it doesn't exist
echo ""
echo "⏳ Creating database..."
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'prismacrud'" | grep -q 1 || psql -U postgres -c "CREATE DATABASE prismacrud"
echo "✓ Database ready"

# Install dependencies
echo ""
echo "⏳ Installing dependencies..."
npm install
echo "✓ Dependencies installed"

# Generate Prisma Client
echo ""
echo "⏳ Generating Prisma Client..."
npm run prisma:generate
echo "✓ Prisma Client generated"

# Run migrations
echo ""
echo "⏳ Running migrations..."
npm run prisma:migrate
echo "✓ Migrations completed"

# Seed database
echo ""
read -p "Do you want to seed the database with sample data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    npm run seed
    echo "✓ Database seeded"
fi

echo ""
echo "✅ Setup completed successfully!"
echo ""
echo "Next steps:"
echo "  - Run demo: npm run dev"
echo "  - Open Prisma Studio: npm run prisma:studio"
echo "  - Build project: npm run build"
echo ""
