/*
Copyright 2019 New Vector Ltd

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import React, { useState, useRef } from "react";
import { _t, _td } from "~tchap-web/src/languageHandler";

import AuthPage from "~tchap-web/src/components/views/auth/AuthPage";
import AuthBody from "~tchap-web/src/components/views/auth/AuthBody";
import EmailField from "~tchap-web/src/components/views/auth/EmailField";
import Field from "~tchap-web/src/components/views/elements/Field";
import Spinner from "~tchap-web/src/components/views/elements/Spinner";
import { ButtonEvent } from "~tchap-web/src/components/views/elements/AccessibleButton";
import { Button } from "@vector-im/compound-web";
import { emailLooksValid } from "@element-hq/element-web-shared-utils";
import { ErrorMessage } from "~tchap-web/src/components/structures/ErrorMessage";
import Login, { OAuthNativeFlow } from "~tchap-web/src/Login";
import TchapUtils from "../../../util/TchapUtils";
import { ValidatedServerConfig } from "~tchap-web/src/utils/ValidatedServerConfig";
import { startOAuthLogin } from "../../../../utils/oauth/authorize";
import Modal from "~tchap-web/src/Modal";
import QuestionDialog from "~tchap-web/src/components/views/dialogs/QuestionDialog";

interface IProps {
    //propagate the server config change
    onServerConfigChange(config: ValidatedServerConfig): void;
}

//This page is map to EMAIL_PRECHECK_SSO
//It aims at selecting the homeserver based on user email input, then it redirects to MAS
export default function EmailVerificationPage(props: IProps) {
    const [loading, setLoading] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");
    const [buttonDisabled, setButtonDisabled] = useState<boolean>(true);
    const [errorText, setErrorText] = useState<string>("");
    const [isCreateAccount, setIsCreateAccount] = useState<boolean>(false);

    const emailFieldRef = useRef<Field>(null);

    const checkEmailField = async (fieldString: string = email): Promise<boolean> => {
        const fieldOk = await emailFieldRef.current?.validate({ allowEmpty: false, focused: true });
        return !!fieldOk && emailLooksValid(fieldString);
    };

    const displayError = (errorString: string): void => {
        setErrorText(errorString);
        setLoading(false);
    };

    const setUpCurrentHs = async (hs: Record<string, any>): Promise<ValidatedServerConfig | null> => {
        try {
            const validatedServerConfig: ValidatedServerConfig = await TchapUtils.makeValidatedServerConfig(hs);
            return validatedServerConfig;
        } catch (err) {
            return null;
        }
    };

    const onSubmit = async (event: React.FormEvent, createAccount = false): Promise<void> => {
        event.preventDefault();
        setIsCreateAccount(createAccount);
        setLoading(true);
        const isFieldCorrect = await checkEmailField();

        if (!isFieldCorrect) {
            displayError(_t("auth|proconnect|error_email"));
            return;
        }

        // check email domain and start sso with agentconnect
        try {
            // get user homeserver from his email
            const hs: Record<string, any> | void = await TchapUtils.fetchHomeserverForEmail(email);
            if (!hs) {
                displayError(
                    `Impossible de trouver un homeserver pour cette adresse email: "${email}", merci de contacter support@tchap.beta.gouv.fr`,
                );
                return;
            }

            if (TchapUtils.isExternalHomeserver(hs.base_url)) {
                const { finished } = Modal.createDialog(QuestionDialog, {
                    title: _t("auth|email_verification_external_warning"),
                    description: _t("auth|email_verification_external_warning_description", { email }),
                    hasCancelButton: true,
                    button: _t("action|continue"),
                });
                const [success] = await finished;
                // If the user is not sure of his email, we just the close the warning modal so he can check his email
                if (!success) {
                    setLoading(false);
                    return;
                }
            }

            const validatedServerConfig = await setUpCurrentHs(hs);
            if (!validatedServerConfig) {
                displayError(_t("auth|proconnect|error_homeserver"));
                return;
            }
            /* use oidcNativeFlow */
            const login = new Login(hs.base_url, hs.base_url, null, {
                delegatedAuthentication: validatedServerConfig.delegatedAuthentication,
            });

            const loginFlows = await login.getFlows(false);
            const flowOauth = loginFlows.find((flow) => flow.type === "oauthNativeFlow")! as OAuthNativeFlow;
            await startOAuthLogin(
                validatedServerConfig.delegatedAuthentication!,
                flowOauth.clientId,
                validatedServerConfig.hsUrl,
                validatedServerConfig.isUrl,
                createAccount,
                email,
            );

            setLoading(false);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : String(err);
            displayError(`${_t("auth|proconnect|error")} : ${errorMessage}`);
        }
    };

    const onInputChanged = async (event: React.FormEvent<HTMLInputElement>) => {
        const emailString = event.currentTarget.value;
        setEmail(emailString);
        const isEmailValid = await checkEmailField(emailString);
        setButtonDisabled(!isEmailValid);
    };

    const getButtonGroup = () => {
        return (
            <div className="tc-verification-page_buttons">
                <Button
                    data-testid="mas-connect"
                    title={_t("action|sign_in")}
                    className="mx_Login_fullWidthButton"
                    kind="primary"
                    disabled={buttonDisabled || loading}
                    onClick={(e: ButtonEvent) => {
                        onSubmit(e);
                    }}
                >
                    {loading && !isCreateAccount ? <Spinner size={16} /> : _t("action|sign_in")}
                </Button>
                <Button
                    data-testid="mas-create-account"
                    title={_t("action|create_account")}
                    className="mx_Login_fullWidthButton"
                    kind="secondary"
                    disabled={buttonDisabled || loading}
                    onClick={(e: ButtonEvent) => onSubmit(e, true)}
                >
                    {loading && isCreateAccount ? <Spinner size={16} /> : _t("action|create_account")}
                </Button>
            </div>
        );
    };

    return (
        <AuthPage addBlur={false}>
            <AuthBody className="tc-verification-page">
                <div className="tc-verification-page_row">
                    <div className="tc-verification-page_columnLeft">
                        <img
                            src="themes/tchap/img/logos/tchap-logo.svg"
                            alt="Logo Tchap"
                            className="tc-verification-page_logo"
                        />
                        <h1 className="tc-verification-page_title">{_t("auth|email_verification_title")}</h1>
                        <p className="tc-verification-page_description">
                            {_t("auth|email_verification_description")}
                        </p>
                        <form onSubmit={onSubmit} className="tc_pronnect">
                            <fieldset disabled={loading} className="tc_login">
                                <div className="mx_AuthBody_fieldRow">
                                    <EmailField
                                        name="check_email" // define a name so browser's password autofill gets less confused
                                        label={_td("auth|proconnect|email_placeholder")}
                                        labelRequired={_td("auth|forgot_password_email_required")}
                                        labelInvalid={_td("auth|forgot_password_email_invalid")}
                                        value={email}
                                        autoFocus={true}
                                        onChange={(event: React.FormEvent<HTMLInputElement>) => onInputChanged(event)}
                                        fieldRef={emailFieldRef}
                                    />
                                </div>
                                {errorText && <ErrorMessage message={errorText} />}
                                {getButtonGroup()}
                            </fieldset>
                        </form>
                    </div>
                    <div className="tc-verification-page_columnRight">
                        <img
                            src="themes/tchap/img/backgrounds/product_tchap.svg"
                            alt=""
                            className="tc-verification-page_illustration"
                        />
                    </div>
                </div>
            </AuthBody>
        </AuthPage>
    );
}
