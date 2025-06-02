'use client';
import React, { useState, useEffect } from 'react';
import styles from './LegalPages.module.css';
import {useParams, useRouter} from "next/navigation";

const LegalPages = () => {
    const {section} =useParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(
        Array.isArray(section) ? section[0] : section || "faq"
    );
    useEffect(() => {
        if (section) {
            setActiveTab(Array.isArray(section) ? section[0] : section);
        }
    }, [section]);



    // Update active tab based on URL hash
    // useEffect(() => {
    //     const hash = window.location.hash.replace('#', '');
    //     if (hash && ['faq', 'privacy-policy', 'terms-conditions'].includes(hash)) {
    //         setActiveTab(hash);
    //     }
    // }, [activeTab]);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        router.push(`/legal/${tab}`);
        // window.location.hash = tab;
    };

    return (
        <div className={styles.legalPagesContainer}>
            <div className={styles.tabsContainer}>
                <button 
                    className={`${styles.tabButton} ${activeTab === 'faq' ? styles.active : ''}`}
                    onClick={() => handleTabChange('faq')}
                >
                    FAQ
                </button>
                <button 
                    className={`${styles.tabButton} ${activeTab === 'privacy-policy' ? styles.active : ''}`}
                    onClick={() => handleTabChange('privacy-policy')}
                >
                    Privacy Policy
                </button>
                <button 
                    className={`${styles.tabButton} ${activeTab === 'terms-conditions' ? styles.active : ''}`}
                    onClick={() => handleTabChange('terms-conditions')}
                >
                    Terms & Conditions
                </button>
            </div>

            <div className={styles.contentContainer}>
                {activeTab === 'faq' && (
                    <div className={styles.tabContent}>
                        <h1>FAQ - Frequently Asked Questions</h1>
                        <div className={styles.faqSection}>
                            <h2>1. What is Indian Ocean Imports & Exports (Pvt) Ltd?</h2>
                            <p>Indian Ocean Imports & Exports (Pvt) Ltd is a diversified multinational corporation based in Sri Lanka, operating across various industries including pharmaceuticals, seafood processing, hospitality, entertainment, agriculture, and commodity trading.</p>

                            <h2>2. In which countries do you operate?</h2>
                            <p>We have operations in Sri Lanka, Latvia, the United Arab Emirates, and Sierra Leone, with global trade links spanning Europe, the Middle East, Asia, and Africa.</p>

                            <h2>3. What industries are you involved in?</h2>
                            <ul>
                                <li>Pharmaceuticals</li>
                                <li>Seafood Processing (Latvia)</li>
                                <li>Hospitality (Sri Lanka)</li>
                                <li>Entertainment & Nightlife</li>
                                <li>Commodity Trading (Dubai)</li>
                                <li>Aquaculture</li>
                                <li>Agriculture, Cocoa, and Fisheries (Sierra Leone)</li>
                            </ul>

                            <h2>4. How can I partner with Indian Ocean (Pvt) Ltd?</h2>
                            <p>Please email us at sales@indianocean.lk or visit our Contact Page to get in touch with our corporate or regional offices.</p>

                            <h2>5. Are your operations environmentally sustainable?</h2>
                            <p>Yes, sustainability is central to our operations, from eco-friendly aquaculture and agriculture to CSR initiatives in education and healthcare.</p>

                            <h2>6. Do you operate any hospitality brands?</h2>
                            <p>Yes, we operate Sennya Resorts, a luxury eco-boutique hotel in Belihuloya, Sri Lanka.</p>

                            <h2>7. What are your CSR focus areas?</h2>
                            <p>We are committed to supporting education, healthcare, skills development, and sustainable livelihoods in all regions where we operate.</p>
                        </div>
                    </div>
                )}

                {activeTab === 'privacy-policy' && (
                    <div className={styles.tabContent}>
                        <h1>Privacy Policy</h1>
                        <p className={styles.effectiveDate}>Effective Date 2025/04/15</p>

                        <p>At Indian Ocean Imports & Exports (Pvt) Ltd, your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information when you visit our website or interact with us online.</p>

                        <h2>1. Information We Collect</h2>
                        <ul>
                            <li>Personal information you provide through forms (e.g., name, email, phone number)</li>
                            <li>Communication details from email or direct inquiries</li>
                            <li>Website usage data via cookies and analytics tools</li>
                        </ul>

                        <h2>2. How We Use Your Information</h2>
                        <ul>
                            <li>To respond to your inquiries and provide customer support</li>
                            <li>To send relevant business updates or marketing material (with your consent)</li>
                            <li>To analyze website performance and improve user experience</li>
                        </ul>

                        <h2>3. Data Security</h2>
                        <p>We implement strict security protocols to protect your personal data from unauthorized access, misuse, or disclosure.</p>

                        <h2>4. Sharing Information</h2>
                        <p>We do not sell or rent your information. Your data may be shared internally or with trusted partners solely for business-related purposes, under strict confidentiality.</p>

                        <h2>5. Cookies</h2>
                        <p>Our site uses cookies for tracking analytics and improving site functionality. You may disable cookies via your browser settings.</p>

                        <h2>6. Your Rights</h2>
                        <p>You may request access, correction, or deletion of your personal data by contacting us at info@indianocean.lk.</p>

                        <h2>7. Updates to this Policy</h2>
                        <p>We reserve the right to update this Privacy Policy at any time. Any changes will be posted on this page.</p>
                    </div>
                )}

                {activeTab === 'terms-conditions' && (
                    <div className={styles.tabContent}>
                        <h1>Terms & Conditions</h1>
                        <p className={styles.effectiveDate}>Effective Date 2025/04/15</p>

                        <p>Welcome to www.indianocean.lk. By using our website, you agree to comply with and be bound by the following Terms and Conditions:</p>

                        <h2>1. Use of Website</h2>
                        <p>This site is intended for informational purposes about Indian Ocean Imports & Exports (Pvt) Ltd. Unauthorized use or misuse of content, trademarks, or data is strictly prohibited.</p>

                        <h2>2. Intellectual Property</h2>
                        <p>All content including text, graphics, logos, and images is the property of Indian Ocean Imports & Exports (Pvt) Ltd and protected by intellectual property laws.</p>

                        <h2>3. External Links</h2>
                        <p>Our website may contain links to third-party sites. We are not responsible for the content or privacy practices of external websites.</p>

                        <h2>4. Disclaimer</h2>
                        <p>All content is provided &quot;as is&quot; without any guarantees. While we strive to ensure accuracy, we make no warranties regarding completeness or reliability.</p>

                        <h2>5. Limitation of Liability</h2>
                        <p>We are not liable for any direct, indirect, or incidental damages resulting from the use or inability to use this website.</p>

                        <h2>6. Governing Law</h2>
                        <p>These terms shall be governed in accordance with the laws of the Democratic Socialist Republic of Sri Lanka.</p>

                        <h2>7. Contact</h2>
                        <p>For any concerns regarding these terms, please contact us at info@indianocean.lk.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LegalPages; 