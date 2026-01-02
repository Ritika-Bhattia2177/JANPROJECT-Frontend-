import React from 'react';

/**
 * Tailwind CSS Demo Component
 * Showcases various Tailwind utilities and custom component classes
 */
const TailwindDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 py-12 px-4">
      <div className="container-custom">
        {/* Header */}
        <header className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🎨 Tailwind CSS is Ready!
          </h1>
          <p className="text-xl text-gray-600">
            Clean fonts, responsive design, and beautiful components
          </p>
        </header>

        {/* Buttons Section */}
        <section className="card mb-8 animate-slideUp">
          <h2 className="card-title mb-6">Button Styles</h2>
          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary">Primary Button</button>
            <button className="btn btn-secondary">Secondary Button</button>
            <button className="btn btn-success">Success Button</button>
            <button className="btn btn-danger">Danger Button</button>
            <button className="btn btn-warning">Warning Button</button>
            <button className="btn btn-outline">Outline Button</button>
            <button className="btn btn-ghost">Ghost Button</button>
          </div>
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Button Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <button className="btn btn-primary btn-sm">Small</button>
              <button className="btn btn-primary">Medium</button>
              <button className="btn btn-primary btn-lg">Large</button>
            </div>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="mb-8 space-y-4">
          <div className="alert alert-success">
            <span className="text-xl">✓</span>
            <span>Your changes have been saved successfully!</span>
          </div>
          <div className="alert alert-error">
            <span className="text-xl">✕</span>
            <span>An error occurred. Please try again.</span>
          </div>
          <div className="alert alert-warning">
            <span className="text-xl">⚠</span>
            <span>This action cannot be undone.</span>
          </div>
          <div className="alert alert-info">
            <span className="text-xl">ℹ</span>
            <span>New features are now available!</span>
          </div>
        </section>

        {/* Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="card card-hover">
            <div className="card-header">
              <h3 className="card-title text-primary-600">Responsive Design</h3>
              <p className="card-subtitle">Mobile-first approach</p>
            </div>
            <div className="card-body">
              <p className="text-gray-600">
                Tailwind CSS uses a mobile-first breakpoint system that adapts beautifully to all screen sizes.
              </p>
            </div>
            <div className="card-footer">
              <span className="badge badge-primary">Mobile First</span>
              <button className="btn btn-sm btn-primary">Learn More</button>
            </div>
          </div>

          <div className="card card-hover">
            <div className="card-header">
              <h3 className="card-title text-success-600">Utility Classes</h3>
              <p className="card-subtitle">Build faster</p>
            </div>
            <div className="card-body">
              <p className="text-gray-600">
                Use utility classes to rapidly build custom designs without writing custom CSS.
              </p>
            </div>
            <div className="card-footer">
              <span className="badge badge-success">Fast</span>
              <button className="btn btn-sm btn-success">Explore</button>
            </div>
          </div>

          <div className="card card-hover">
            <div className="card-header">
              <h3 className="card-title text-danger-600">Component Library</h3>
              <p className="card-subtitle">Pre-built components</p>
            </div>
            <div className="card-body">
              <p className="text-gray-600">
                Access a comprehensive library of pre-styled components ready to use in your project.
              </p>
            </div>
            <div className="card-footer">
              <span className="badge badge-danger">Ready to Use</span>
              <button className="btn btn-sm btn-danger">View All</button>
            </div>
          </div>
        </section>

        {/* Form Example */}
        <section className="card mb-8">
          <h2 className="card-title mb-6">Form Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="John Doe" />
              <p className="form-help">Enter your full name as it appears on your ID</p>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="john@example.com" />
            </div>

            <div className="form-group">
              <label className="form-label">Country</label>
              <select className="form-select">
                <option>Select your country</option>
                <option>United States</option>
                <option>Canada</option>
                <option>United Kingdom</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" className="form-input" placeholder="Enter password" />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" rows="4" placeholder="Type your message here..."></textarea>
            </div>

            <div className="form-group md:col-span-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="form-checkbox" />
                <span className="text-sm text-gray-700">I agree to the terms and conditions</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button className="btn btn-outline">Cancel</button>
            <button className="btn btn-primary">Submit Form</button>
          </div>
        </section>

        {/* Badges & Status */}
        <section className="card mb-8">
          <h2 className="card-title mb-6">Badges & Status Indicators</h2>
          <div className="flex flex-wrap gap-3">
            <span className="badge badge-primary">New</span>
            <span className="badge badge-success">Active</span>
            <span className="badge badge-danger">Urgent</span>
            <span className="badge badge-warning">Pending</span>
            <span className="badge badge-gray">Draft</span>
          </div>
        </section>

        {/* Typography */}
        <section className="card mb-8">
          <h2 className="card-title mb-6">Typography</h2>
          <div className="space-y-4">
            <h1 className="text-primary-600">Heading 1 - Large Display</h1>
            <h2 className="text-secondary-600">Heading 2 - Section Title</h2>
            <h3 className="text-success-600">Heading 3 - Subsection</h3>
            <h4 className="text-danger-600">Heading 4 - Component Title</h4>
            <p className="text-gray-700 leading-relaxed">
              Regular paragraph text with comfortable line height for easy reading. 
              Tailwind's typography utilities make it simple to create beautiful, 
              readable content that scales perfectly across all devices.
            </p>
            <p className="text-sm text-gray-600">
              Small text for captions, footnotes, and secondary information.
            </p>
          </div>
        </section>

        {/* Responsive Grid */}
        <section className="card mb-8">
          <h2 className="card-title mb-6">Responsive Grid System</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <div 
                key={num}
                className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white p-6 rounded-lg text-center font-semibold shadow-elevation-2 hover:shadow-elevation-3 transition-shadow"
              >
                Grid Item {num}
              </div>
            ))}
          </div>
        </section>

        {/* Color Palette */}
        <section className="card">
          <h2 className="card-title mb-6">Color Palette</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Primary Colors</h3>
              <div className="flex gap-2">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                  <div 
                    key={shade}
                    className={`bg-primary-${shade} w-12 h-12 rounded-lg shadow-sm`}
                    title={`primary-${shade}`}
                  ></div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Success Colors</h3>
              <div className="flex gap-2">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                  <div 
                    key={shade}
                    className={`bg-success-${shade} w-12 h-12 rounded-lg shadow-sm`}
                    title={`success-${shade}`}
                  ></div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Danger Colors</h3>
              <div className="flex gap-2">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                  <div 
                    key={shade}
                    className={`bg-danger-${shade} w-12 h-12 rounded-lg shadow-sm`}
                    title={`danger-${shade}`}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            🎉 Tailwind CSS is successfully integrated and ready to use!
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Check <strong>TAILWIND_SETUP_GUIDE.md</strong> for complete documentation
          </p>
        </footer>
      </div>
    </div>
  );
};

export default TailwindDemo;
