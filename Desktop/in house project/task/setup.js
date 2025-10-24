// Sensokart Setup Script
// Run this script to easily configure your Sensokart installation

(function() {
    // Check if running in browser
    if (typeof window === 'undefined') {
        console.log('This script must be run in a browser environment');
        return;
    }
    
    // Setup function
    function setupSensokart() {
        // Create setup UI
        const setupContainer = document.createElement('div');
        setupContainer.id = 'sensokart-setup';
        setupContainer.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; justify-content: center; align-items: center;">
                <div style="background: white; padding: 30px; border-radius: 10px; max-width: 600px; width: 90%;">
                    <h2 style="margin-top: 0; color: #007bff;">Sensokart Setup</h2>
                    <p>Configure your Sensokart installation:</p>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Business Template:</label>
                        <select id="businessTemplate" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                            <option value="measurement" ${window.SensokartConfig?.businessTemplate === 'measurement' ? 'selected' : ''}>Measurement & Testing</option>
                            <option value="electronics" ${window.SensokartConfig?.businessTemplate === 'electronics' ? 'selected' : ''}>Electronics & Gadgets</option>
                            <option value="fashion" ${window.SensokartConfig?.businessTemplate === 'fashion' ? 'selected' : ''}>Fashion & Apparel</option>
                            <option value="grocery" ${window.SensokartConfig?.businessTemplate === 'grocery' ? 'selected' : ''}>Food & Grocery</option>
                        </select>
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Company Name:</label>
                        <input type="text" id="companyName" value="${window.SensokartConfig?.company?.name || 'Sensokart'}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Contact Email:</label>
                        <input type="email" id="contactEmail" value="${window.SensokartConfig?.company?.email || 'info@sensokart.com'}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Phone Number:</label>
                        <input type="text" id="phoneNumber" value="${window.SensokartConfig?.company?.phone || '+91 9876543210'}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Google Analytics ID (GA4):</label>
                        <input type="text" id="analyticsId" value="${window.SensokartConfig?.google?.analyticsId || 'GA_MEASUREMENT_ID'}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Google Maps API Key:</label>
                        <input type="text" id="mapsApiKey" value="${window.SensokartConfig?.google?.mapsApiKey || 'YOUR_API_KEY'}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    
                    <div style="display: flex; gap: 10px; justify-content: flex-end;">
                        <button id="cancelSetup" style="padding: 10px 20px; background: #6c757d; color: white; border: none; border-radius: 5px; cursor: pointer;">Cancel</button>
                        <button id="saveSetup" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">Save Configuration</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(setupContainer);
        
        // Add event listeners
        document.getElementById('cancelSetup').addEventListener('click', function() {
            document.getElementById('sensokart-setup').remove();
        });
        
        document.getElementById('saveSetup').addEventListener('click', function() {
            // Get values from form
            const companyName = document.getElementById('companyName').value;
            const contactEmail = document.getElementById('contactEmail').value;
            const phoneNumber = document.getElementById('phoneNumber').value;
            const analyticsId = document.getElementById('analyticsId').value;
            const mapsApiKey = document.getElementById('mapsApiKey').value;
            const businessTemplate = document.getElementById('businessTemplate').value;
            
            // Apply business template
            if (window.applyBusinessTemplate) {
                window.applyBusinessTemplate(businessTemplate);
            }
            
            // Update config
            if (window.SensokartConfig) {
                window.SensokartConfig.company.name = companyName;
                window.SensokartConfig.company.email = contactEmail;
                window.SensokartConfig.company.phone = phoneNumber;
                window.SensokartConfig.google.analyticsId = analyticsId;
                window.SensokartConfig.google.mapsApiKey = mapsApiKey;
                window.SensokartConfig.businessTemplate = businessTemplate;
            }
            
            // In a real implementation, this would save to config.js
            // For demo purposes, we'll just show an alert
            alert(`Configuration saved!\nBusiness Template: ${window.BusinessTemplates?.[businessTemplate]?.name || businessTemplate}\nCompany: ${companyName}`);
            document.getElementById('sensokart-setup').remove();
            
            // Reload page to apply changes
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        });
    }
    
    // Add setup button to page
    function addSetupButton() {
        // Only add button on admin pages or for demo purposes, we'll add to all pages
        const setupButton = document.createElement('div');
        setupButton.innerHTML = `
            <div style="position: fixed; bottom: 20px; left: 20px; z-index: 9999;">
                <button id="openSetup" style="background: #28a745; color: white; border: none; border-radius: 50%; width: 50px; height: 50px; font-size: 24px; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.2);">
                    ⚙️
                </button>
            </div>
        `;
        
        document.body.appendChild(setupButton);
        
        // Add click event
        document.getElementById('openSetup').addEventListener('click', setupSensokart);
    }
    
    // Initialize when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addSetupButton);
    } else {
        addSetupButton();
    }
    
    // Expose setup function globally
    window.setupSensokart = setupSensokart;
})();