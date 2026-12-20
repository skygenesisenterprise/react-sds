"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@skygenesisenterprise/react-sds/Alert";
import { ButtonsGroup } from "@skygenesisenterprise/react-sds/ButtonsGroup";
import { Checkbox } from "@skygenesisenterprise/react-sds/Checkbox";
import { Input } from "@skygenesisenterprise/react-sds/Input";
import { RadioButtons } from "@skygenesisenterprise/react-sds/RadioButtons";
import { Select } from "@skygenesisenterprise/react-sds/Select";
import { SDSGrid } from "@skygenesisenterprise/react-sds/sds/layout/SDSGrid";
import { SDSStack } from "@skygenesisenterprise/react-sds/sds/layout/SDSStack";

type Preferred = "email" | "meeting";

type FormValues = {
    name: string;
    organization: string;
    email: string;
    topic: string;
    preferred: Preferred;
    message: string;
    consent: boolean;
};

const emptyValues: FormValues = {
    name: "",
    organization: "",
    email: "",
    topic: "",
    preferred: "email",
    message: "",
    consent: false
};

const topicKeys = ["cloud", "software", "security", "partnership", "other"] as const;

export function ContactForm() {
    const t = useTranslations();
    const [values, setValues] = useState<FormValues>(emptyValues);
    const [submitted, setSubmitted] = useState(false);
    const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

    const errors = {
        name: values.name.trim().length < 2,
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()),
        topic: values.topic === "",
        message: values.message.trim().length < 20,
        consent: !values.consent
    };
    const hasErrors = Object.values(errors).some(Boolean);

    function updateField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
        setValues(current => ({ ...current, [field]: value }));
        if (status === "success") {
            setStatus("idle");
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitted(true);
        if (hasErrors) {
            setStatus("error");
            return;
        }
        setStatus("success");
        setSubmitted(false);
        setValues(emptyValues);
    }

    function handleReset() {
        setValues(emptyValues);
        setSubmitted(false);
        setStatus("idle");
    }

    return (
        <form noValidate onSubmit={handleSubmit}>
            <SDSStack gap={5}>
                {status === "error" && (
                    <Alert
                        severity="error"
                        title={t("contact.form.errorTitle")}
                        description={t("contact.form.errorDescription")}
                    />
                )}
                {status === "success" && (
                    <Alert
                        severity="success"
                        title={t("contact.form.successTitle")}
                        description={t("contact.form.successDescription")}
                        closable
                        onClose={() => setStatus("idle")}
                    />
                )}

                <p className="fr-mb-0">{t("contact.form.intro")}</p>

                <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 2 }} gap={4}>
                    <Input
                        label={t("contact.form.name.label")}
                        nativeInputProps={{
                            name: "name",
                            autoComplete: "name",
                            placeholder: t("contact.form.name.placeholder"),
                            value: values.name,
                            "aria-required": true,
                            onChange: event => updateField("name", event.target.value)
                        }}
                        state={submitted && errors.name ? "error" : "default"}
                        stateRelatedMessage={
                            submitted && errors.name ? t("contact.form.name.error") : undefined
                        }
                    />
                    <Input
                        label={t("contact.form.organization.label")}
                        nativeInputProps={{
                            name: "organization",
                            autoComplete: "organization",
                            placeholder: t("contact.form.organization.placeholder"),
                            value: values.organization,
                            onChange: event => updateField("organization", event.target.value)
                        }}
                    />
                </SDSGrid>

                <Input
                    label={t("contact.form.email.label")}
                    hintText={t("contact.form.email.hint")}
                    nativeInputProps={{
                        name: "email",
                        type: "email",
                        autoComplete: "email",
                        placeholder: t("contact.form.email.placeholder"),
                        value: values.email,
                        "aria-required": true,
                        onChange: event => updateField("email", event.target.value)
                    }}
                    state={submitted && errors.email ? "error" : "default"}
                    stateRelatedMessage={
                        submitted && errors.email ? t("contact.form.email.error") : undefined
                    }
                />

                <SDSGrid columns={{ mobile: 1, tablet: 2, desktop: 2 }} gap={4}>
                    <Select
                        label={t("contact.form.topic.label")}
                        state={submitted && errors.topic ? "error" : "default"}
                        stateRelatedMessage={
                            submitted && errors.topic
                                ? t("contact.form.topic.error")
                                : undefined
                        }
                        nativeSelectProps={{
                            name: "topic",
                            value: values.topic,
                            "aria-required": true,
                            onChange: event => updateField("topic", event.target.value)
                        }}
                    >
                        <option value="">{t("contact.form.topic.placeholder")}</option>
                        {topicKeys.map(key => (
                            <option key={key} value={key}>
                                {t(`contact.form.topic.options.${key}`)}
                            </option>
                        ))}
                    </Select>

                    <RadioButtons
                        name="preferred"
                        legend={t("contact.form.preferred.legend")}
                        orientation="vertical"
                        options={[
                            {
                                label: t("contact.form.preferred.options.email"),
                                nativeInputProps: {
                                    name: "preferred",
                                    value: "email",
                                    checked: values.preferred === "email",
                                    onChange: () => updateField("preferred", "email")
                                }
                            },
                            {
                                label: t("contact.form.preferred.options.meeting"),
                                nativeInputProps: {
                                    name: "preferred",
                                    value: "meeting",
                                    checked: values.preferred === "meeting",
                                    onChange: () => updateField("preferred", "meeting")
                                }
                            }
                        ]}
                    />
                </SDSGrid>

                <Input
                    textArea
                    label={t("contact.form.message.label")}
                    hintText={t("contact.form.message.hint")}
                    nativeTextAreaProps={{
                        name: "message",
                        rows: 7,
                        placeholder: t("contact.form.message.placeholder"),
                        value: values.message,
                        "aria-required": true,
                        onChange: event => updateField("message", event.target.value)
                    }}
                    state={submitted && errors.message ? "error" : "default"}
                    stateRelatedMessage={
                        submitted && errors.message
                            ? t("contact.form.message.error")
                            : undefined
                    }
                />

                <Checkbox
                    options={[
                        {
                            label: t("contact.form.consent.label"),
                            nativeInputProps: {
                                name: "consent",
                                checked: values.consent,
                                onChange: event => updateField("consent", event.target.checked)
                            }
                        }
                    ]}
                    state={submitted && errors.consent ? "error" : "default"}
                    stateRelatedMessage={
                        submitted && errors.consent
                            ? t("contact.form.consent.error")
                            : undefined
                    }
                />

                <p className="fr-text--xs fr-mb-0">{t("contact.form.requiredNote")}</p>

                <ButtonsGroup
                    inlineLayoutWhen="md and up"
                    buttons={[
                        {
                            type: "submit",
                            children: t("contact.form.submit")
                        },
                        {
                            priority: "secondary",
                            onClick: handleReset,
                            children: t("contact.form.reset")
                        }
                    ]}
                />
            </SDSStack>
        </form>
    );
}
