# ExpenseTracker - Modern Expense Tracking Application

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. This application helps users manage their personal finances with intuitive expense tracking, filtering, analytics, and export capabilities.

## 🌟 Features

### Core Functionality
- **Add Expenses**: Create new expenses with date, amount, category, and description
- **Expense Management**: View, edit, and delete expenses with a clean interface
- **Smart Filtering**: Filter expenses by date range, category, and search terms
- **Data Persistence**: All data is stored locally using localStorage

### Categories
- Food
- Transportation
- Entertainment
- Shopping
- Bills
- Other

### Dashboard & Analytics
- **Summary Cards**: Total spending, monthly spending, daily averages, and active categories
- **Visual Charts**: 
  - Pie chart for spending by category
  - Line chart for monthly spending trends
  - Bar chart for category breakdown by month
  - Daily spending chart for the last 30 days
- **Recent Activity**: Quick view of the most recent expenses
- **Top Categories**: See which categories you spend the most on

### Advanced Features
- **Export Functionality**: Export all expenses to CSV format
- **Form Validation**: Comprehensive validation for all expense inputs
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Professional UI**: Clean, modern interface with intuitive navigation
- **Sample Data**: Includes sample expenses to demonstrate features

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or later
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd expense-tracker-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

## 📱 How to Use

### Adding Your First Expense
1. Click "Add Expense" in the navigation bar or "Quick Add" on the dashboard
2. Fill in the expense details:
   - **Amount**: Enter the expense amount (must be greater than 0)
   - **Date**: Select the date of the expense
   - **Category**: Choose from the predefined categories
   - **Description**: Add a description of the expense
3. Click "Add Expense" to save

### Viewing and Managing Expenses
1. Navigate to the "Expenses" tab
2. View all expenses in a organized list with category icons and colors
3. Use the search bar to find specific expenses by description or category
4. Click the filter button to filter by:
   - Category
   - Date range (start and end dates)
5. Edit expenses by clicking the edit icon
6. Delete expenses by clicking the trash icon (with confirmation)

### Dashboard Analytics
1. Navigate to the "Dashboard" tab to see:
   - **Total Spending**: Across all expenses
   - **Monthly Spending**: Current month with comparison to previous month
   - **Average per Day**: Daily spending average
   - **Active Categories**: Number of categories with expenses
   - **Top Categories**: Your biggest spending categories
   - **Recent Expenses**: Latest 5 expenses
   - **Visual Charts**: Multiple chart types showing spending patterns

### Exporting Data
1. Click the "Export" button in the navigation
2. Your expense data will be downloaded as a CSV file
3. The file includes: Date, Description, Category, and Amount for each expense

## 🛠️ Technical Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern, responsive design
- **Icons**: Lucide React for consistent iconography
- **Charts**: Recharts for beautiful data visualizations
- **Date Handling**: date-fns for robust date operations
- **Storage**: localStorage for client-side data persistence

## 📁 Project Structure

```
src/
├── app/
│   └── page.tsx              # Main application component
├── components/
│   ├── Dashboard.tsx         # Dashboard with summary cards and analytics
│   ├── ExpenseCharts.tsx     # Chart components for data visualization
│   ├── ExpenseForm.tsx       # Form for adding/editing expenses
│   ├── ExpenseList.tsx       # List view with filtering capabilities
│   └── Navigation.tsx        # Navigation bar component
├── lib/
│   ├── constants.ts          # Application constants and categories
│   ├── sampleData.ts         # Sample expense data for demonstration
│   ├── storage.ts            # localStorage utilities and data management
│   └── utils.ts              # Utility functions and helpers
└── types/
    └── expense.ts            # TypeScript type definitions
```

## 🎨 Design Features

- **Professional Color Scheme**: Blue-based palette with category-specific colors
- **Responsive Layout**: Mobile-first design that works on all screen sizes
- **Intuitive Navigation**: Tab-based navigation with mobile hamburger menu
- **Visual Feedback**: Loading states, hover effects, and smooth transitions
- **Accessibility**: Proper contrast ratios and keyboard navigation support

## 📊 Sample Data

The application includes sample expense data to help you explore features immediately. This data includes various categories and dates to demonstrate the analytics capabilities.

## 🔧 Customization

### Adding New Categories
1. Edit `src/lib/constants.ts`
2. Add new categories to the `EXPENSE_CATEGORIES` array
3. Add corresponding colors to `CATEGORY_COLORS`
4. Add appropriate icons to `CATEGORY_ICONS`

### Modifying Charts
- Chart configurations can be found in `src/components/ExpenseCharts.tsx`
- All charts use Recharts and can be customized for different visualizations

## 🚨 Known Limitations

- Data is stored in localStorage (client-side only)
- No user authentication or multi-user support
- No cloud sync or backup functionality
- Limited to modern browsers with localStorage support

## 🤝 Contributing

This is a demo application showcasing modern web development practices. Feel free to fork and modify for your own needs.

## 📄 License

This project is open source and available under the MIT License.

## 🎯 Future Enhancements

Potential improvements for a production version:
- Cloud database integration
- User authentication and accounts
- Recurring expense templates
- Budget tracking and alerts
- Advanced reporting and insights
- Mobile app version
- Import from bank statements
- Multi-currency support

---

**ExpenseTracker** - Take control of your finances with style! 💰📊
