import { Link } from "react-router-dom";
import { ActionIcon, Group, Paper, Text, Tooltip } from "@mantine/core";
import {
    IconBrandFacebook,
    IconBrandX,
    IconBrandInstagram,
    IconBrandYoutube,
} from "@tabler/icons-react";
import "./Footer.css";

const SOCIALS = [
    {
        href: "https://www.facebook.com/sewaamfoundation",
        label: "Facebook",
        icon: <IconBrandFacebook size={22} />,
    },
    {
        href: "https://www.x.com/sewaamfoundation",
        label: "X (Twitter)",
        icon: <IconBrandX size={20} />,
    },
    {
        href: "https://www.youtube.com/@Sewaamfoundation",
        label: "YouTube",
        icon: <IconBrandYoutube size={22} />,
    },
    {
        href: "https://www.instagram.com/sewaamfoundation/",
        label: "Instagram",
        icon: <IconBrandInstagram size={22} />,
    },
];

export default function Footer() {
    return (
        <footer
            className="footer-wrap"
            id="contact"
            style={{
                backgroundImage: "url('/images/Sewaam Foundation Compassion Collage.png')",
                backgroundSize: "cover",
                backgroundPosition: "center top",
            }}
        >
            <div className="footer-inner">

                {/* Brand Column */}
                <div className="footer-col brand-col">
                    <Link to="/" className="footer-logo-link">
                        <img
                            src="/images/sewaam_foundation_logo_dark_text_transparent.png"
                            alt="Sewaam Foundation"
                            className="footer-logo-img"
                            onError={(e) => { e.target.onerror = null; e.target.src = "/images/sewaam_foundation_logo_dark_text_transparent.png"; }}
                        />
                    </Link>
                    <p className="footer-brand-desc">
                        Sewaam Foundation is dedicated to empowering vulnerable communities, feeding elders and hungry families, rescuing animals, and educating children across India.
                    </p>

                    {/* Social links */}
                    <Group gap={12} mt={16} wrap="wrap">
                        {SOCIALS.map(({ href, label, icon }) => (
                            <ActionIcon
                                key={label}
                                component="a"
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                size={48}
                                radius="xl"
                                variant="filled"
                                color="forest"
                                style={{
                                    color: "#fff",
                                    transition: "transform 0.18s, box-shadow 0.18s",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-4px)";
                                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(45,122,31,0.35)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)";
                                    e.currentTarget.style.boxShadow = "none";
                                }}
                            >
                                {icon}
                            </ActionIcon>
                        ))}
                    </Group>
                </div>

                {/* Quick Links Column */}
                <div className="footer-col">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links-list">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/campaigns">Featured Campaigns</Link></li>
                        <li><Link to="/blog">Blog &amp; Stories</Link></li>
                        <li><a href="/#about">About Our Mission</a></li>
                        <li><a href="/#needs">Essential Needs</a></li>
                        <li><Link to="/campaigns">Donate Now</Link></li>
                    </ul>
                </div>

                {/* Initiatives Column */}
                <div className="footer-col">
                    <h4 className="footer-heading">Our Initiatives</h4>
                    <ul className="footer-links-list">
                        <li><span>Meals for Elders & Hungry</span></li>
                        <li><span>Stray Animal Rescue & Care</span></li>
                        <li><span>Child Education Support</span></li>
                        <li><span>Disaster Relief & Healthcare</span></li>
                    </ul>
                </div>

                {/* Contact Column */}
                <div className="footer-col contact-col">
                    <h4 className="footer-heading">Get in Touch</h4>
                    <p className="footer-contact-item">
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=73+Ganesh+Ganj,+Bada+Ganpati,+Indore"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-contact-link"
                        >
                            <span className="footer-contact-icon">📍</span>
                            73 Ganesh Ganj, Bada Ganpati, Indore.
                        </a>
                    </p>
                    <p className="footer-contact-item">
                        <a href="mailto:Support@Sewaam.Com" className="footer-contact-link">
                            <span className="footer-contact-icon">✉️</span>
                            Support@Sewaam.Com
                        </a>
                    </p>
                    <p className="footer-contact-item">
                        <a href="tel:+919644515188" className="footer-contact-link">
                            <span className="footer-contact-icon">📞</span>
                            +91 96445 15188
                        </a>
                    </p>

                    <Link to="/campaigns" className="footer-donate-pill">
                        Donate Now →
                    </Link>
                </div>
            </div>

            {/* Bottom bar — payment icons + copyright */}
            <div className="footer-bottom-bar">
                <div className="footer-bottom-inner">
                    <span>© {new Date().getFullYear()} Sewaam Foundation. All rights reserved.</span>

                    {/* Payment methods */}
                    <Group className="footer-payments" gap={10} align="center" wrap="wrap">
                        <Text size="xs" fw={600} c="dimmed">We accept</Text>

                        {/* UPI */}
                        <Tooltip label="UPI" withArrow>
                            <Paper withBorder radius="md" bg="white" px={10} py={5} style={{ display: "flex", alignItems: "center", gap: "6px", height: "32px" }}>
                                <svg viewBox="0 0 70 30" width="45" height="20" xmlns="http://www.w3.org/2000/svg">
                                    <text x="0" y="22" fontSize="20" fontWeight="900" fill="#737373" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="1.5">UPI</text>
                                </svg>
                                <svg viewBox="0 0 32 32" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M 4 2 L 4 30 L 18 16 Z" fill="#FF6B00" />
                                    <path d="M 14 8 L 14 24 L 28 16 Z" fill="#0D9B4A" />
                                </svg>
                            </Paper>
                        </Tooltip>

                        {/* Visa */}
                        <Tooltip label="Visa" withArrow>
                            <Paper withBorder radius="md" bg="white" px={12} py={5} style={{ display: "flex", alignItems: "center", height: "32px" }}>
                                <svg viewBox="0 0 48 16" width="42" height="16">
                                    <text x="0" y="14" fontSize="14" fontWeight="900" fill="#1a1f71" fontFamily="Arial" letterSpacing="-0.5">VISA</text>
                                </svg>
                            </Paper>
                        </Tooltip>

                        {/* Mastercard */}
                        <Tooltip label="Mastercard" withArrow>
                            <Paper withBorder radius="md" bg="white" px={8} py={5} style={{ display: "flex", alignItems: "center", height: "32px" }}>
                                <svg viewBox="0 0 38 24" width="38" height="24">
                                    <circle cx="14" cy="12" r="10" fill="#eb001b" />
                                    <circle cx="24" cy="12" r="10" fill="#f79e1b" />
                                    <path d="M19 5.3a10 10 0 0 1 0 13.4A10 10 0 0 1 19 5.3z" fill="#ff5f00" />
                                </svg>
                            </Paper>
                        </Tooltip>

                        {/* RuPay */}
                        <Tooltip label="RuPay" withArrow>
                            <Paper withBorder radius="md" bg="white" px={8} py={5} style={{ display: "flex", alignItems: "center", height: "32px" }}>
                                <svg viewBox="0 0 60 20" width="46" height="20">
                                    <text x="0" y="15" fontSize="13" fontWeight="800" fill="#016938" fontFamily="Arial">Ru</text>
                                    <text x="20" y="15" fontSize="13" fontWeight="800" fill="#e8692a" fontFamily="Arial">Pay</text>
                                </svg>
                            </Paper>
                        </Tooltip>

                        {/* Net Banking */}
                        <Tooltip label="Net Banking" withArrow>
                            <Paper withBorder radius="md" bg="white" px={10} py={5} style={{ display: "flex", alignItems: "center", height: "32px" }}>
                                <Text size="xs" fw={700} c="dark">Net Banking</Text>
                            </Paper>
                        </Tooltip>
                    </Group>

                    <span className="footer-slogan">Kindness Feeds Lives.</span>
                </div>
            </div>
        </footer>
    );
}
