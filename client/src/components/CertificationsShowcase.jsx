import { useState } from "react";
import { Anchor, Badge, Box, Group, Image, Modal, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconAward, IconCheck, IconExternalLink, IconZoomIn } from "@tabler/icons-react";
import "./CertificationsShowcase.css";

const CERT_GROUPS = [
    {
        id: "reg-darpan-pan",
        image: "/images/ngodarpan.png",
        label: "Registration, NGO Darpan & PAN",
        certs: ["Registration Certificate", "NGO Darpan", "PAN"],
    },
    {
        id: "tan-12a-80g",
        image: "/images/Tan12a80gcertificate.png",
        label: "TAN, 12A & 80G Tax Exemption",
        certs: ["TAN", "12A Certificate", "80G Certificate"],
    },
];

const TRUST_HIGHLIGHTS = [
    "Govt. Registered NGO",
    "NITI Aayog Darpan Listed",
    "12A Tax Exempt Status",
    "80G Donor Tax Benefit",
];

/**
 * Displays Sewaam Foundation's official certificate collages with verified badges and a fullscreen lightbox.
 */
export default function CertificationsShowcase({ variant = "mint" }) {
    const [selectedCert, setSelectedCert] = useState(null);

    return (
        <section className={`about-certs-section about-certs-section--${variant}`}>
            <div className="about-certs-container">
                <Stack align="center" gap="sm" maw={660} mx="auto" mb={42}>
                    <Badge
                        variant="light"
                        color="orange"
                        size="lg"
                        radius="sm"
                        leftSection={<IconAward size={16} />}
                        styles={{ label: { textTransform: "none", fontWeight: 700 } }}
                    >
                        Our Certifications &amp; Approvals
                    </Badge>
                    <Title order={2} ta="center" fw={800} lh={1.2} fz={{ base: 28, md: 40 }} style={{ letterSpacing: "-0.5px", color: "#1c1917" }}>
                        Official Recognition &amp;
                        <br />
                        Government Certificates
                    </Title>
                    <Text ta="center" fz={15} c="dimmed" lh={1.6}>
                        Sewaam Foundation is legally registered, compliant, and verified for transparent donations and 80G tax exemption.
                    </Text>
                </Stack>

                <SimpleGrid cols={{ base: 1, md: 2 }} spacing={28} mb={32}>
                    {CERT_GROUPS.map((group) => (
                        <Paper key={group.id} radius="lg" withBorder shadow="sm" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                            <Group justify="space-around" gap={8} px="md" py={10} style={{ background: "#f6fbf4", borderBottom: "1px solid #e0f0d8" }}>
                                {group.certs.map((certName) => (
                                    <Text key={certName} fz={12} fw={700} c="green.9" style={{ letterSpacing: "0.2px" }}>{certName}</Text>
                                ))}
                            </Group>

                            <Box
                                component="button"
                                type="button"
                                className="about-certs-media-btn"
                                onClick={() => setSelectedCert(group)}
                                aria-label={`Inspect ${group.label}`}
                            >
                                <img
                                    src={group.image}
                                    alt={group.label}
                                    className="about-certs-img"
                                    loading="lazy"
                                />
                                <span className="about-certs-hover">
                                    <span className="about-certs-hover-pill">
                                        <IconZoomIn size={16} stroke={2.4} />
                                        <span>Inspect Document</span>
                                    </span>
                                </span>
                            </Box>
                        </Paper>
                    ))}
                </SimpleGrid>

                <Group justify="center" gap="sm">
                    {TRUST_HIGHLIGHTS.map((item) => (
                        <Paper key={item} radius="xl" px="md" py={8} withBorder style={{ background: "rgba(255,255,255,0.85)", borderColor: "rgba(21,128,61,0.18)" }}>
                            <Group gap={8} wrap="nowrap">
                                <ThemeIcon size={20} radius="xl" color="green" variant="transparent">
                                    <IconCheck size={16} stroke={3} />
                                </ThemeIcon>
                                <Text fz={13} fw={700} c="#166534">{item}</Text>
                            </Group>
                        </Paper>
                    ))}
                </Group>
            </div>

            <Modal
                opened={!!selectedCert}
                onClose={() => setSelectedCert(null)}
                size="xl"
                radius="lg"
                centered
                title={
                    <Group gap="xs">
                        <Text fw={700} fz={18} c="#111827">{selectedCert?.label}</Text>
                        {selectedCert?.certs.map((tag) => (
                            <Badge key={tag} variant="light" color="green" radius="sm" styles={{ label: { textTransform: "none" } }}>{tag}</Badge>
                        ))}
                    </Group>
                }
            >
                {selectedCert && (
                    <Stack gap="sm">
                        <Image src={selectedCert.image} alt={selectedCert.label} radius="md" fit="contain" />
                        <Anchor href={selectedCert.image} target="_blank" rel="noopener noreferrer" fz={13} fw={600} c="green.8">
                            <Group gap={4} component="span">
                                Open in new tab <IconExternalLink size={14} />
                            </Group>
                        </Anchor>
                    </Stack>
                )}
            </Modal>
        </section>
    );
}
