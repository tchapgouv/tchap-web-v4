<<<<<<< HEAD
<p align="center">
  <a href="https://github.com/tchapgouv">
    <img alt="tchap-logo" src="./apps/web/res/themes/tchap/img/logos/tchap-logo.svg" width="300" />
  </a>
</p>
||||||| 9eb31af157
[![Chat](https://img.shields.io/matrix/element-web:matrix.org?logo=matrix)](https://matrix.to/#/#element-web:matrix.org)
![Tests](https://github.com/element-hq/element-web/actions/workflows/tests.yaml/badge.svg)
![Static Analysis](https://github.com/element-hq/element-web/actions/workflows/static_analysis.yaml/badge.svg)
[![Localazy](https://img.shields.io/endpoint?url=https%3A%2F%2Fconnect.localazy.com%2Fstatus%2Felement-web%2Fdata%3Fcontent%3Dall%26title%3Dlocalazy%26logo%3Dtrue)](https://localazy.com/p/element-web)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=element-web)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=coverage)](https://sonarcloud.io/summary/new_code?id=element-web)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=element-web)
[![Bugs](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=bugs)](https://sonarcloud.io/summary/new_code?id=element-web)
=======
[![Chat](https://img.shields.io/matrix/element-web:matrix.org?logo=matrix)](https://matrix.to/#/#element-web:matrix.org)
![Tests](https://github.com/element-hq/element-web/actions/workflows/tests.yaml/badge.svg)
![Static Analysis](https://github.com/element-hq/element-web/actions/workflows/static_analysis.yaml/badge.svg)
[![Localazy](https://img.shields.io/endpoint?url=https%3A%2F%2Fconnect.localazy.com%2Fstatus%2Felement-web%2Fdata%3Fcontent%3Dall%26title%3Dlocalazy%26logo%3Dtrue)](https://localazy.com/p/element-web)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=element-web)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=coverage)](https://sonarcloud.io/summary/new_code?id=element-web)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=element-web)
[![Bugs](https://sonarcloud.io/api/project_badges/measure?project=element-web&metric=bugs)](https://sonarcloud.io/summary/new_code?id=element-web)
[![DPG Badge][dpg-badge]][dpg-link]
>>>>>>> v1.12.38

<p align="center">
  Bienvenue sur Tchap! Le système de messagerie instantanée du secteur public français
</p>

<p align="center">
  <a href="https://tchap.numerique.gouv.fr">
    Site web de présentation
  </a> -
  <a href="contact@tchap.beta.gouv.fr">
    Contactez-nous
  </a>
</p>

Tchap is a web app that allows you to chat through the matrix protocol for the French public service. It is a soft fork of [Element web](https://github.com/vector-im/element-web), we diverge only for specific requirements.

## Config variables

- tchap_features : Object containing the feature that can be activated by homeserver
    - "feature_email_notification": Email notification
    - "feature_space": Creation of spaces
    - "feature_thread": Activate thread on messages
    - "feature_audio_call": Activate 1 to 1 voice call
    - "feature_video_call": Activate 1 to 1 video call
    - "feature_video_group_call": Activate group call on rooms, for this feature to work, the values of `UIFeature.widgets` needs to be true
    - "feature_screenshare_call": Activate 1 to 1 screenshare
    - feature_create_room_non_encrypted : Activate option to create private non encrypted room
    - feature_use_ec_in_dm: give options to use Element call in DM room
    - feature_red_list: Activate the option for red list
- tchap_desktop:
    - "deep_link_scheme": Determine the value of the scheme depending on the environment, used by tchap-desktop

## File structures
- apps/web/modules -> used for translation, old element module system
- patches_legacy -> legacy patches directory in which code for the patches where put
- patches_tchap -> specific patches used by tchap (using patch package instead of pnpm system)
- patches -> used by element code
- apps/web/src -> Main source of the application
- apps/web/src/tchap -> containing tchap custom react components
- apps/web/res/css/tchap -> containing all tchap custom css
- apps/web/res/themes/tchap-* -> tchap themes
- apps/web/test/unit-tests/tchap -> tchap unit tests
- 

## Local dev installation

```
cd apps/web
pnpm install
pnpm start
```

## Dev guidelines

### Making a change

- In Element code (everything outside of tchap folders) :
  You need to add around your code those comments

```
// :TCHAP: NAME_OF_THE_PATCH
...code
// end :TCHAP:
```

Then also update the `tchap-modifications.json` file. We continue to keep track of the changes we make to the sdk. It will also be easier to separate different functionnality that tchap added to the code

### Compound Web and compound-design-token

We only patch `@vector-im/compound-web` as desired (pnpm patch), whereas we have our fork of compound-design-tokens. In order for compund-web to use our compound-design-tokens fork, we use pnpm workspace overide value, to use the correct compound-design-token package across all the dependencies.

### Patches 

There are two type of patches used by tchap:
1. pnpm
2. patch-packages patches

Most of the pnpm patches are from element, take a look at pnpm-workspace to see the tchap specific.
We also use patch packages in order to be able to have separate patches for the same package (matrix-js-sdk for exemple), which is not possible with pnpm patches. More info about those patches can be found [here](./apps/web/patches_tchap/README.md) 

### Translations
Take a look at [tchap-translations](./apps/web/modules/tchap-translations/README.md) module

### Tests

- All Tchap unit tests use Vitest. Run `pnpm test:unit:tchap` from `apps/web` to execute them.
- For every modification, we need to copy the existing test (if there is one) of the component, move it to tchap folder and modify it accordingly.
- There is another type of unit-test that are directly inside `src` folders which use vitest as runner. We add our test by copying the existing and add the suffixe *.tchap.test, `pnpm test:unit:tchap --args="src/"` (from apps/web), will only find those files to tests
- This project is tested with BrowserStack.

## Copyright & License

Copyright (c) 2014-2017 OpenMarket Ltd  
Copyright (c) 2017 Vector Creations Ltd  
Copyright (c) 2017-2025 New Vector Ltd  
2024-2025, Direction interministérielle du numérique  

This software is multi licensed by New Vector Ltd (Element). It can be used either:

(1) for free under the terms of the GNU Affero General Public License (as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version); OR

(2) for free under the terms of the GNU General Public License (as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version); OR

(3) under the terms of a paid-for Element Commercial License agreement between you and Element (the terms of which may vary depending on what you and Element have agreed to).
Unless required by applicable law or agreed to in writing, software distributed under the Licenses is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the Licenses for the specific language governing permissions and limitations under the Licenses.

Please contact [licensing@element.io](mailto:licensing@element.io) to purchase
an Element commercial license for this software.

<!-- DPG Badge References -->

[dpg-badge]: https://img.shields.io/badge/Verified-DPG-3333AB?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iMzEiIGhlaWdodD0iMzMiIHZpZXdCb3g9IjAgMCAzMSAzMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE0LjIwMDggMjEuMzY3OEwxMC4xNzM2IDE4LjAxMjRMMTEuNTIxOSAxNi40MDAzTDEzLjk5MjggMTguNDU5TDE5LjYyNjkgMTIuMjExMUwyMS4xOTA5IDEzLjYxNkwxNC4yMDA4IDIxLjM2NzhaTTI0LjYyNDEgOS4zNTEyN0wyNC44MDcxIDMuMDcyOTdMMTguODgxIDUuMTg2NjJMMTUuMzMxNCAtMi4zMzA4MmUtMDVMMTEuNzgyMSA1LjE4NjYyTDUuODU2MDEgMy4wNzI5N0w2LjAzOTA2IDkuMzUxMjdMMCAxMS4xMTc3TDMuODQ1MjEgMTYuMDg5NUwwIDIxLjA2MTJMNi4wMzkwNiAyMi44Mjc3TDUuODU2MDEgMjkuMTA2TDExLjc4MjEgMjYuOTkyM0wxNS4zMzE0IDMyLjE3OUwxOC44ODEgMjYuOTkyM0wyNC44MDcxIDI5LjEwNkwyNC42MjQxIDIyLjgyNzdMMzAuNjYzMSAyMS4wNjEyTDI2LjgxNzYgMTYuMDg5NUwzMC42NjMxIDExLjExNzdMMjQuNjI0MSA5LjM1MTI3WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==
[dpg-link]: https://digitalpublicgoods.net/r/element
