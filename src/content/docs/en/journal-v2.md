---
title: V2 change log
description: "Corrections made to RIA31 V2: date, criterion, text before and text after."
traduction: "a-relire"
editUrl: false
tableOfContents: false
---

This page lists the corrections made to V2 since it was taken over from the working group's spreadsheet. The working group still has to approve them. V1 does not change.

## Status of the sheets

On 22 December 2026, the 82 sheets move from "Draft" to "Published". "Published" means that the sheet is online and can still change. The "Approved" status remains reserved for sheets that the working group has approved.

## Criterion numbers

A number published in V1 keeps its meaning in V2. A new criterion is given a free number. When a V2 sheet comes from V1, it states the original criterion.

On 22 December 2026, four drafts swapped numbers to comply with this rule:

| Criterion | Number before | Number after | Reason |
|---|---|---|---|
| Means of reducing the impacts | CAD-3.01.3 | [CAD-3.01.2](/en/v2/cad-3-01-2/) | It is CAD-3.01-2 in V1 |
| Limits and risks of each stage | CAD-3.01.2 | [CAD-3.01.3](/en/v2/cad-3-01-3/) | Not in V1 |
| Monitoring of ethics and professional conduct | STR-1.05.3 | [STR-1.05.2](/en/v2/str-1-05-2/) | It is STR-1.05-2 in V1 |
| Multidisciplinary leads | STR-1.05.2 | [STR-1.05.3](/en/v2/str-1-05-3/) | Part of STR-1.05-1 in V1 |

Three V1 criteria change number in V2, without the old number being used for anything else:

| V1 | V2 |
|---|---|
| [STR-1.03-1 bis](/en/v1/str-1-03-1-bis/) | [STR-1.03.4](/en/v2/str-1-03-4/) |
| [CAD-4.02](/en/v1/cad-4-02/) | [CAD-4.02.2](/en/v2/cad-4-02-2/) |
| [STR-2.01](/en/v1/str-2-01/) | [STR-2.01.1](/en/v2/str-2-01-1/) and [STR-2.01.2](/en/v2/str-2-01-2/) |

## CAD-6.01: bias, without hosting

22 December 2026. The question was about hosting. The why, the test, the indicator and the limitations were about bias. [CAD-6.01](/en/v2/cad-6-01/) now deals with bias in the data.

- **Question before**: Are the recommendations of frameworks dealing with hosting (for example the HOSTING family of the RGESN) applied to the storage and handling of the AI system's data?
- **Question after**: Are the datasets of the AI system checked to detect bias?
- **Data removed**: Green IT and Regulatory compliance themes, SDGs 7, 9 and 13, AFNOR SPEC BP5 and BP10.
- **Questions by theme removed**: Green IT and Regulatory compliance. [CAD-6.05](/en/v2/cad-6-05/) takes up their substance. Original texts:
  - Are the recommendations of the HOSTING family of the RGESN or of an equivalent framework applied to the infrastructure for storing and handling the AI system's data in order to limit its environmental impact, in particular through indicators such as PUE?
  - Do the hosting and storage configurations of the AI system's data comply with the applicable regulatory requirements, in particular the GDPR on data location and digital sovereignty requirements such as SecNumCloud?

## CAD-6.05: new criterion on hosting

22 December 2026. [CAD-6.05](/en/v2/cad-6-05/) takes up the hosting question from the former CAD-6.01. V2 goes from 77 to 78 criteria. CAD-6.02 asks for the impacts of hosting to be documented, CAD-6.05 asks for the recommendations to be applied.

- **Taken from the former CAD-6.01**: shortened question, questions by theme, SDGs and AFNOR SPEC.
- **Taken from CAD-6.02**: adapted why, PUE, WUE and CUE, limitations, Planet impact.
- **New**: the test and the indicator "Share of hosting recommendations applied".
- **Simplified afterwards**: an example added, the Green IT question removed because it repeated the main question, and the Regulatory compliance question shortened.
- **To be completed**: difficulty, frequency of checks and people involved.

## BCK-5.02: new criterion on the right to be forgotten and AI agents

22 December 2026. [BCK-5.02](/en/v2/bck-5-02/) checks that an AI agent really forgets a person who asks for the erasure of their data. V2 goes from 78 to 79 criteria.

- **Sources**: GDPR, [CNIL sheet on the rights of individuals](https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes), [note by the CNIL and the CIANum on agentic AI](https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf) (July 2026).
- **To be approved**: all the text is new.
- **To be completed**: difficulty, frequency of checks, people involved and SDGs.

## STR-3.03 to STR-3.07: AI under control, based on ANSSI

22 December 2026. V2 asked for security criteria to be defined, without saying which ones. Five criteria reword ANSSI recommendations. We kept those that relate to Sustainable IT: protection of people's data, human control, transparency and continuity of service. V2 goes from 79 to 84 criteria.

| Sheet | Question | Generative AI | RAG | Agentic AI |
|---|---|---|---|---|
| [STR-3.03](/en/v2/str-3-03/) | Does the AI show each person only the data they are allowed to see? | R8, R10, R18 and R35 | R8 and R30 | principles 2 and 5 |
| [STR-3.04](/en/v2/str-3-04/) | Does a person approve important actions before the AI carries them out? | R9 and R27 | R3 and R3+ | principle 3 |
| [STR-3.05](/en/v2/str-3-05/) | Can we trace what the AI received, decided and did? | R29 | R19 | principle 7 |
| [STR-3.06](/en/v2/str-3-06/) | Can we stop the AI in an emergency and keep working without it? | R15 | - | principle 6 |
| [STR-3.07](/en/v2/str-3-07/) | Do we forbid entering sensitive data into consumer AI tools? | R34 | - | - |

- **Sources**: ANSSI, [generative AI](https://messervices.cyber.gouv.fr/documents-guides/Recommandations_de_s%C3%A9curit%C3%A9_pour_un_syst%C3%A8me_d_IA_g%C3%A9n%C3%A9rative.pdf) (29 April 2024), [RAG](https://messervices.cyber.gouv.fr/documents-guides/Guide_Securisation_des_systemes_d_IA_generative_augmentee_par_recuperation.pdf) (13 October 2026), [agentic AI](https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_ia-agentique_v1.0.pdf) (October 2026). Both guides are under the Licence Ouverte 2.0.
- **To be approved**: all the text is new. ANSSI has not reviewed these criteria.
- **To be completed**: difficulty, frequency of checks, impacts and SDGs.

## STR-6.02 to STR-6.04: additions on the effects of AI on work

29 December 2026. An occupational psychologist suggested additions for three sheets. They go into the existing sections: people involved, how to test, indicators and limitations.

| Sheet | Additions |
|---|---|
| [STR-6.02](/en/v2/str-6-02/) | People involved, three tests, two indicators, one limitation |
| [STR-6.03](/en/v2/str-6-03/) | People involved, four tests, three indicators, two limitations |
| [STR-6.04](/en/v2/str-6-04/) | People involved, three tests, two indicators, one limitation |

- **Correction**: the full wording of STR-6.03 ended with two question marks.
- **Sources**: French Labour Code, articles [R. 4121-2](https://code.travail.gouv.fr/code-du-travail/r4121-2) and [L. 2312-8](https://code.travail.gouv.fr/code-du-travail/l2312-8); INRS, [brochure ED 6403](https://www.inrs.fr/media.html?refINRS=ED+6403); LaborIA, [guide to deploying AI at work](https://www.laboria.ai/wp-content/uploads/2025/03/LaborIA-Explorer-Guide-du-deploiement-de-l%CA%BCIA-au-travail_Mars-2025.pdf) (March 2025), page 17.
- **To be approved**: all the added text is new.
- **To be completed**: difficulty, frequency of checks, impacts and SDGs. The list of people involved has no value for employee representatives or for the occupational health and prevention service.

## Strategy family in plain language

22 December 2026. We rewrote fifteen sheets: question, why, example and, except for STR-6.07 and STR-6.08, test. We also simplified the questions by theme, the indicators and the limitations of 31 sheets. The examples are invented.

| Sheet | Before | After |
|---|---|---|
| [STR-1.01](/en/v2/str-1-01/) | Are the Sustainable Development Goals (SDGs) covered identified, and is the service consistent with them? | Do we know which SDGs the service contributes to, and do we check that it contradicts none of them? |
| [STR-1.03.4](/en/v2/str-1-03-4/) | When the need for AI is established, is an alternative to generative AI considered? | Did we study another solution before choosing generative AI? |
| [STR-1.04](/en/v2/str-1-04/) | Has a multidisciplinary, multicultural and inclusive team been formed? | Does the project team bring together varied jobs and profiles? |
| [STR-1.06](/en/v2/str-1-06/) | Has a red team (penetration testers) been set up to study the emergent behaviours and unknown effects of the models? | Have testers tried to make the model misbehave before go-live (“red team”)? |
| [STR-1.07](/en/v2/str-1-07/) | Is an impartial external stakeholder called on to assess compliance with this framework? | Does an impartial outside person check that the project complies with this framework? |
| [STR-3.01](/en/v2/str-3-01/) | Are the criteria for assessing sensitivity defined? | Have we written down what makes a piece of data or a use sensitive? |
| [STR-3.02](/en/v2/str-3-02/) | Are the criteria for assessing security defined? | Have we written down the criteria for judging the security of the AI system? |
| [STR-6.01](/en/v2/str-6-01/) | Case law on labour law and AI is changing quickly. Do you follow these changes with dedicated regulatory monitoring? | Do we follow court decisions and rules on work and AI? |
| [STR-6.02](/en/v2/str-6-02/) | Are the internal socio-technical impacts of AI taken into account with all the stakeholders? | Do we study, with everyone concerned, what AI changes in the work? |
| [STR-6.03](/en/v2/str-6-03/) | Were the psychosocial risks (RPS) linked to setting up the AI system assessed before deployment? | Were psychosocial risks assessed before the AI went live? |
| [STR-6.04](/en/v2/str-6-04/) | Is the moving / redeployment of the activities taken over by the AI system planned, towards activities that are more rewarding for the workers? | Has interesting work been planned for the people whose tasks AI takes over? |
| [STR-6.05](/en/v2/str-6-05/) | Do users have an anonymous and secure alert system in the event of an infringement of fundamental rights? | Can an AI that infringes fundamental rights be reported anonymously and safely? |
| [STR-6.06](/en/v2/str-6-06/) | Have you communicated and updated the GPEC following the impact of setting up AI? | Has jobs and skills planning (GPEC) been updated since AI arrived? |
| [STR-6.07](/en/v2/str-6-07/) | Do you have training adapted to each profile, such as "augmented manager"? | Does each profile have AI training adapted to its work? |
| [STR-6.08](/en/v2/str-6-08/) | Do you make sure that risk management is carried out in line with the results of the regulatory monitoring of AI throughout the project? | Do we update the project's risks when AI regulation changes? |

**Lines removed**, because they were copied from another sheet and unrelated to the question: the limitations of [STR-1.03.2](/en/v2/str-1-03-2/), [STR-1.03.3](/en/v2/str-1-03-3/), [STR-5.02](/en/v2/str-5-02/) and [STR-5.03](/en/v2/str-5-03/), and the indicator of [STR-5.03](/en/v2/str-5-03/).

<details>
<summary>Original texts of the Strategy family</summary>

### STR-1.01

- **Why**: Need to develop AI services that are useful and not trivial. It must be possible to call into question the legitimacy of setting up an AI system if the business value is too low compared with the risks
- **How to test**: Justify the SDG implemented by the AI. Does the purpose of the AI service not run counter to the SDGs? How many of the 17 SDGs does this AI cover?
- **Questions by theme**: **Usefulness:** Is the need addressed by the project aligned with at least one SDG, without contravening any? **Green IT:** Has the environmental impact of the AI system been assessed (carbon footprint, life cycle assessment...) and does it meet SDG 13 in particular?
- **Indicators**: List of the SDG(s) implemented / the 17 SDGs
- **Limitations**: No weighting between SDGs. Keep the balance between the 3 Ps

### STR-1.02.1

- **Questions by theme**: **Security:** Does the level of risk prevention not make the service become obsolete too quickly? **Green IT:** Have you anticipated how you will manage the end of life of this solution and of the associated IT equipment / infrastructure it requires? **Green IT:** Could you communicate in full transparency on the durability of your solution (where applicable)?
- **Indicators**: Yes/No
- **Limitations**: This criterion is evolving: changes in the measurement of technical debt, obsolescence of the equipment used

### STR-1.02.2

- **Questions by theme**: **Security:** Guarantees that the data can be retrieved at any time are established, as is the ability to change supplier (reversibility) **Security:** Have the risks relating to the transferability of the developments been analysed? **Explainability:** Are the developments documented to allow the explainability of the applications into which they will be transferred?

### STR-1.03.1

- **Questions by theme**: **Usefulness:** Has the usefulness of the project been validated by a commission or senior management and a representative panel of potential users?
- **Indicators**: Yes/No
- **Limitations**: some trivial AIs meet a customer / market need

### STR-1.03.2

- **Questions by theme**: **Usefulness:** Can the subject be handled with a method other than AI?
- **Indicators**: Yes/No
- **Limitations**: some trivial AIs meet a customer / market need

### STR-1.03.3

- **Questions by theme**: **Usefulness:** Can the need be addressed by the most frugal technical choices possible (models...)? **Green IT:** Has a benchmark been carried out to identify the solution that uses the least energy / best meets the requirements of the RGESN?
- **Indicators**: Yes/No
- **Limitations**: some trivial AIs meet a customer / market need

### STR-1.03.4

- **Why**: Are there no other alternatives that meet the customer's need (statistics?) and use less energy?
- **How to test**: Grid of alternatives for each need, with supporting arguments
- **Questions by theme**: **Usefulness:** Has a study been carried out to confirm that generative AI is the only solution to meet the need? **Green IT:** Has a study been carried out to identify the non-generative AI solution that consumes less and requires fewer physical resources?
- **Indicators**: Yes/No
- **Limitations**: Business teams may have generative AI as an objective without knowing the other alternatives available

### STR-1.04

- **Why**: Is an inclusive and multidisciplinary team in place to help mitigate bias in the development of the model, in particular unconscious bias, regulations, good practice, and to take multiple issues into account?
- **How to test**: A core of essential profiles is present: lawyer, CSR/Sustainable IT, data scientist.
- **Questions by theme**: **Social and ethical:** have you set up a multidisciplinary committee (including for example experts in ethics, sociology, law or the environment) to support thinking on the social and ethical impacts of AI?
- **Indicators**: Number of profiles assigned / Number of profiles identified
- **Limitations**: Difficulty in identifying the profiles, scope of the team's decisions (legitimacy)

### STR-1.05.1

- **Questions by theme**: **Usefulness:** Does the ethics and environmental committee that follows the project throughout its life have the power to raise the alarm? **Regulatory compliance:** Does all communication highlighting the project's positive environmental impacts comply with the European "Green Claims" directive?

### STR-1.05.2

- **Questions by theme**: **Usefulness:** Is monitoring of the solution in place to make sure that, as needs change over time, they remain aligned with the principles of ethics and professional conduct? **Social and ethical:** Do the practices followed guarantee that the AI respects the principles of justice, equity, inclusion and non-discrimination?

### STR-1.05.3

- **Questions by theme**: **Regulatory compliance:** Are the leads involved in monitoring compliance with regulations (GDPR, AI Act, sector standards) and with the applicable legislation? **Social and ethical:** Does CSR governance, with these leads, ensure that the social and ethical impacts of AI projects (equity, inclusion, non-discrimination) are taken into account?

### STR-1.06

- **Why**: AI models can produce potentially dangerous outputs taking various forms, for example hate speech. Before the release of an AI training model, its designers must carry out studies and research on its emergent behaviours, possibly calling on an independent team to run adversarial tests ("Red team"). The results of these tests must be made public at the same time as the model is released
- **How to test**: Formation of the red team and its mandate
- **Questions by theme**: **Security:** Is there a cybersecurity mechanism to detect potential drift in the model? **Social and ethical:** Is there a vigilance mechanism to inform users of potential drift in the model?
- **Indicators**: Number of profiles assigned / Number of profiles identified
- **Limitations**: Difficulty in identifying the profiles, scope of the team's decisions (legitimacy)

### STR-1.07

- **Why**: Are the members of the project best placed to judge compliance?
- **How to test**: Which person is in charge of the assessment
- **Questions by theme**: **Green IT:** Does the project benefit from external expertise to assess the project's environmental risks? **Social and ethical:** Does the project benefit from external expertise to assess the project's social and ethical issues?
- **Indicators**: Yes/No

### STR-2.01.1

- **Questions by theme**: **Regulatory compliance:** Are all the obligations required by the DATA ACT (EU) 2023/2854 fully in place?
- **Indicators**: Yes/No
- **Limitations**: Difficulty in grasping the complete life cycle, sovereignty space

### STR-2.01.2

- **Questions by theme**: **Social and ethical:** are users informed of the security risks relating to data processing?
- **Indicators**: Yes/No
- **Limitations**: Difficulty in grasping the complete life cycle, sovereignty space

### STR-3.01

- **Questions by theme**: **Usefulness:** Are the defined criteria for assessing sensitivity suited to the nature of the service provided by the AI system and usable in practice by project teams? **Regulatory compliance:** Are the defined criteria for assessing sensitivity aligned with the regulatory categories of sensitive data in the GDPR and the risk levels of the AI Act, and is this classification documented?

### STR-3.02

- **Questions by theme**: **Security:** Do the criteria for assessing security explicitly cover the confidentiality, integrity and availability of the data, the models and the results produced by the AI system?

### STR-4.01

- **Questions by theme**: **Usefulness:** Is multi-stakeholder AI governance systematically called on from the experimentation phases of any AI system, producing documented decisions that effectively guide the project's choices? **Explainability:** Are the decisions and opinions issued by multi-stakeholder AI governance documented, traced and reported back in an understandable way to project teams from the experimentation phases onwards? **Social and ethical:** Does multi-stakeholder AI governance include representatives of end users and of stakeholders from outside the technical teams, guaranteeing the diversity of perspectives and the social legitimacy of the decisions taken from the experimentation phases onwards?
- **Indicators**: Availability of the charter and rules
- **Limitations**: Based on a voluntary approach by those involved to sign up to the proposal

### STR-4.02

- **Questions by theme**: **Security:** Does the process for controlling and monitoring shadow AI make it possible to detect unsupervised uses of AI that present risks for the security of the organisation's data and systems, and to trigger appropriate corrective measures? **Explainability:** Does the shadow AI control process produce a readable and up-to-date map of all the AI systems used in the organisation, making it possible to clearly identify unsupervised uses?
- **Indicators**: Availability of the charter and rules
- **Limitations**: Based on a voluntary approach by those involved to sign up to the proposal

### STR-4.03

- **Questions by theme**: **Regulatory compliance:** Does AI governance guarantee that uses of AI comply with the regulations in force, in particular the AI Act and the GDPR, by including active regulatory monitoring that makes it possible to update the governing framework as legislation changes?
- **Indicators**: Availability of the charter and rules
- **Limitations**: Based on a voluntary approach by those involved to sign up to the proposal

### STR-5.01

- **Questions by theme**: **Explainability:** Is the AI charter written in clear and unambiguous language, accessible to all the employees concerned, with an understandable justification of the restrictions and of the framework of use defined? **Model training:** Does the AI charter define a framework and restrictions specific to the training and experimentation phases, in particular concerning the data that can be used to train models and the scope of the experiments allowed? **Social and ethical:** Was the AI charter drawn up in consultation with the representatives of the employees and stakeholders concerned, and is it circulated in a way that guarantees collective support for the restrictions and the framework of use defined?
- **Indicators**: Traceability of requests, number of inferences
- **Limitations**: Limiting AI to certain uses may be seen as divisive if some employees are excluded from the mass use of AI systems

### STR-5.02

- **Questions by theme**: **Usefulness:** Are the objectives to be reached by the AI system formalised as measurable indicators, shared and understood by all the project's business and technical stakeholders? **Green IT:** Do the formalised objectives of the AI system include explicit environmental targets, defining an acceptable level of ecological footprint and balancing expected performance with restraint in the resources consumed? **Regulatory compliance:** Are the formalised objectives of the AI system documented and consistent with the purposes declared under the GDPR and with the documentation requirements of the AI Act, guaranteeing that the system will not be used for unintended or non-compliant purposes?
- **Indicators**: Traceability of requests, number of inferences
- **Limitations**: Limiting AI to certain uses may be seen as divisive if some employees are excluded from the mass use of AI systems

### STR-5.03

- **Questions by theme**: **Security:** Are the residual security risks of the AI system and the chain of responsibility in the event of an incident clearly defined, documented and brought to the attention of everyone concerned by its use? **Regulatory compliance:** Does the documentation of the risks and responsibilities linked to the AI system meet the transparency and information obligations imposed by the AI Act and the GDPR, with traceability showing that this information has indeed been circulated to the parties concerned?
- **Indicators**: Traceability of requests, number of inferences
- **Limitations**: Limiting AI to certain uses may be seen as divisive if some employees are excluded from the mass use of AI systems

### STR-6.01

- **Questions by theme**: **Usefulness:** Is regulatory monitoring dedicated to changes in case law on labour law and AI in place, and does it produce operational recommendations that are regularly built into the project's practices? **Social and ethical:** Are the changes in case law identified by the regulatory monitoring shared with employee representatives and social stakeholders, in order to guarantee effective protection of the rights of the workers affected by the AI system?

### STR-6.02

- **Questions by theme**: **Usefulness:** Have the socio-technical impacts of setting up the AI system been analysed with all the stakeholders concerned, producing concrete actions aimed at guaranteeing collective support and the success of the organisational transformation? **Social and ethical:** Has a structured social dialogue been established with all the stakeholders, including employee representative bodies, to identify and deal fairly with the socio-technical impacts of setting up the AI system on all the categories of workers concerned?

### STR-6.03

- **Questions by theme**: **Usefulness:** Was an assessment of the psychosocial risks linked to setting up the AI system carried out before deployment, producing concrete and targeted preventive measures for the at-risk situations and populations identified? **Regulatory compliance:** Was the assessment of the psychosocial risks linked to the AI system included in the single occupational risk assessment document (DUERP), carried out in compliance with the obligations of the French Labour Code and documented in a traceable way before deployment? **Social and ethical:** Were the workers concerned and their representatives involved in the assessment of the psychosocial risks linked to the AI system, in a participatory approach guaranteeing that all the impacts on quality of life at work are identified and dealt with fairly?

### STR-6.04

- **Questions by theme**: **Social and ethical:** Was the plan for redeployment towards more rewarding activities built jointly with the workers concerned and their representatives, guaranteeing fair transitions and preserving the dignity and professional fulfilment of each person affected by the AI system?

### STR-6.05

- **Questions by theme**: **Social and ethical:** Is the alert system designed and promoted so as to be accessible to all user profiles, including the most vulnerable, by establishing an organisational culture that values ethical alerts as an act of collective responsibility?

### STR-6.06

- **Why**: the organisation's choice, with trade union negotiations, whether or not to use AI. Reallocation of the time saved by the use of agents. Social governance risks. Regulatory compliance risks
- **How to test**: Update of the GPEC. Update of the risk management table. Update of the single risk assessment document
- **Questions by theme**: **Social and ethical:** Were the updating and communication of the GPEC carried out as part of an open social dialogue with all the stakeholders, guaranteeing that the career transitions brought about by the AI system are fair for all the worker profiles concerned?
- **Indicators**: risk management: criticality scoring
- **Limitations**: Depends on the size and culture of the organisation

### STR-6.07

- **Why**: the organisation's choice, with trade union negotiations, whether or not to use AI. Reallocation of the time saved by the use of agents. Social governance risks. Regulatory compliance risks
- **Questions by theme**: **Regulatory compliance:** Do the training courses adapted to each typical profile meet the training obligations imposed by the AI Act for users of AI systems, and is their completion documented and traceable for each employee concerned? **Social and ethical:** Are the training courses adapted to each typical profile accessible on a fair basis to all the employees concerned, including the profiles least at ease with digital tools, in order to prevent any form of internal digital divide linked to the deployment of the AI system?
- **Limitations**: Depends on the size and culture of the organisation

### STR-6.08

- **Why**: the organisation's choice, with trade union negotiations, whether or not to use AI. Reallocation of the time saved by the use of agents. Social governance risks. Regulatory compliance risks
- **Questions by theme**: **Security:** Is the management of the AI system's security risks adjusted in good time to each significant regulatory change identified by the monitoring, with a documented update of the security measures and of the acceptable risk thresholds? **Green IT:** Does the regulatory monitoring include tracking changes in the environmental standards and requirements applicable to the AI system, and is risk management updated accordingly to guarantee the project's continued ecological compliance? **Regulatory compliance:** Is the AI project's risk management subject to periodic compliance audits that take in the latest regulatory changes identified by the monitoring, producing traceable documentation showing the project's continued compliance with the requirements of the AI Act and the GDPR?
- **Indicators**: risk management: criticality scoring
- **Limitations**: Depends on the size and culture of the organisation

</details>

## Project scoping family in plain language

22 December 2026. We rewrote 14 sheets: question, why, example and test. We also simplified the questions by theme, the indicators and the limitations of the family. The examples are invented.

| Sheet | Before | After |
|---|---|---|
| [CAD-1.01](/en/v2/cad-1-01/) | Is awareness-raising and/or training of stakeholders (including the user) on ethical and environmental topics deployed? | Do we train everyone concerned, users included, in ethics and the environment? |
| [CAD-2.02](/en/v2/cad-2-02/) | Do we have up-to-date technical compliance documentation for internal components and those of suppliers? | Do we have up-to-date technical documentation, for our components and those of suppliers? |
| [CAD-2.03](/en/v2/cad-2-03/) | Are the controls implemented for the models suitable, relevant and proportionate to the risks, to avoid excessive control? | Are the limits placed on the model in proportion to the risks? |
| [CAD-4.01](/en/v2/cad-4-01/) | Are standards, regulations and good practice checklists used as a reference? | Do we check the project against standards, the law and good practices? |
| [CAD-4.03](/en/v2/cad-4-03/) | Have the non-functional requirements for the technical operability of the service been assessed against the purpose of the service? | Do the technical requirements (availability, response time, recovery) match the need? |
| [CAD-4.04](/en/v2/cad-4-04/) | Do we manage the environmental and ethical performance of the AI system throughout its life cycle? | Do we track figures on the environment and ethics throughout the life of the system? |
| [CAD-5.01](/en/v2/cad-5-01/) | Is the model likely to discriminate unintentionally against certain groups? | Do we check that the model's answers do not disadvantage certain groups? |
| [CAD-6.01](/en/v2/cad-6-01/) | Are the datasets of the AI system checked to detect bias? | Do we check the datasets to spot bias in them? |
| [CAD-6.02](/en/v2/cad-6-02/) | Are the environmental impacts of data hosting and storage documented and tracked over time? | Do we track over time the environmental impact of data storage and hosting? |
| [CAD-6.03](/en/v2/cad-6-03/) | Are obsolete or unnecessary data tracked and deleted? | Do we spot data that is unnecessary or too old in order to delete it? |
| [CAD-6.04](/en/v2/cad-6-04/) | Do you use a targeted dataset suited to the business need? | Do we use only the data that is useful for the business team's need? |
| [CAD-8.01](/en/v2/cad-8-01/) | Is the model assessed in the POC really the one that will be deployed in production? | Is the model put into production really the one we tested? |
| [CAD-9.01](/en/v2/cad-9-01/) | Is a reference list of the environmental impacts of the AI project created and maintained? | Does a single document bring together the environmental impacts of the project? |
| [CAD-9.02](/en/v2/cad-9-02/) | Are complex models broken down into smaller, independent modules? | Do we split complex models into smaller, independent parts? |

**Sections removed**, because they were copied from another sheet, unrelated to the question or replaced by the example: [CAD-2.02](/en/v2/cad-2-02/) (indicators), [CAD-2.02](/en/v2/cad-2-02/) (limitations), [CAD-2.02](/en/v2/cad-2-02/) (use cases), [CAD-6.02](/en/v2/cad-6-02/) (use cases), [CAD-6.03](/en/v2/cad-6-03/) (indicators), [CAD-6.03](/en/v2/cad-6-03/) (limitations), [CAD-6.03](/en/v2/cad-6-03/) (use cases).

<details>
<summary>Original texts of the Project scoping family</summary>

### CAD-1.01

- **Why**: Is a plan to build skills on ethics and the environment in place and suited to each profile?
- **How to test**: Number of people trained in the ethical and environmental topics of AI, and are the skills acquisition objectives met?
- **Questions by theme**: **Green IT:** Does the awareness-raising or training include the environmental impacts of AI projects and the associated uses? **Social and ethical:** Do these actions help to strengthen ethics, fairness, inclusion and social responsibility in the use of AI?
- **Indicators**: Number of stakeholders trained / total number of stakeholders
- **Limitations**: Where to set the cursor between the needs of the project and the knowledge actually acquired
- **Use cases**: Are certification courses on Sustainable IT deployed? Example: MOOC INR and certifications

### CAD-2.01.1

- **Questions by theme**: **Green IT:** Does the matrix take into account the environmental impacts of AI systems to guide their eligibility and compliance? **Regulatory compliance:** Is the matrix aligned with the regulatory requirements of the AI Act (2026), and does it make it easy to check the compliance of AI systems?
- **Indicators**: Number of criteria assessed and covered / 7
- **Limitations**: Risks of conflicts, trade-offs with other themes already in place such as security

### CAD-2.01.2

- **Questions by theme**: **Security:** Do these practices make it possible to protect AI systems against risks, malicious uses and data breaches? **Explainability:** Can the decisions and processes of the AI be explained in an understandable way to users and stakeholders thanks to these measures? **Model training:** Are these aspects taken into account from the design and training phases of the models, to guarantee the ethics, fairness and robustness of the systems? **Social and ethical:** Do these practices guarantee respect for fundamental social and ethical values (inclusion, non-discrimination, fairness, responsibility)?
- **Indicators**: Number of criteria assessed and covered / 7
- **Limitations**: Risks of conflicts, trade-offs with other themes already in place such as security

### CAD-2.02

- **Why**: Need for transparency throughout the life cycle
- **How to test**: Is the technical compliance documentation provided and updated by the supplier throughout the life cycle? Have the degree of accuracy and the criteria for measuring accuracy been communicated to users? Is automatic recording of events (logs) in place while these systems are operating?
- **Questions by theme**: **Security:** Does the documentation include the measures for identifying, preventing and correcting the risks linked to AI systems, whether internal or external? **Green IT:** Does the documentation take into account the environmental impacts of the data, models and components used in the AI system? **Explainability:** Does the documentation enable internal and external stakeholders to understand clearly the decisions, limits, capabilities and processes of the AI models? **Model training:** Does the documentation cover the methods and validations used when training the models, to ensure their quality, ethics and robustness?
- **Indicators**: Number of criteria assessed and checked / 7
- **Limitations**: Risks of conflicts, trade-offs with other themes already in place such as security
- **Use cases**: Identification of the technical risk in order to assess the project risk

### CAD-2.03

- **Why**: The limitations of the models implemented by designers must remain reasonable and proportionate to the proven risks, while respecting the intended purposes and the useful features of the models. Designers must take care not to distort the generated language more than necessary, in particular for regulatory or ideological reasons
- **How to test**: Is there a risk assessment, and are means of controlling the risks in place? Are the controls implemented for the models reasonable and proportionate to the risks?
- **Questions by theme**: **Security:** Do these controls make it possible to identify and prevent effectively the risks linked to security and to the uses of AI models? **Explainability:** Do the controls applied make it possible to clarify the decisions, limits and results of the models for stakeholders? **Social and ethical:** Do the controls help to ensure that the models respect ethical principles, fairness and inclusion, while avoiding needless excessive control?
- **Limitations**: Risks of conflicts, trade-offs with other themes already in place such as security

### CAD-3.01.1

- **Questions by theme**: **Security:** Does the life cycle include measures to identify and manage security risks at each stage of the project? **Green IT:** Do the stages of the life cycle include the assessment and reduction of the environmental impact of data, models and infrastructure?
- **Limitations**: Capacity to support all projects, and the difficulty of measuring across the whole life cycle of projects and across all projects.

### CAD-3.01.2

- **Questions by theme**: **Green IT:** Is the environmental impact of the unit processes assessed, and are concrete actions implemented to reduce it?
- **Limitations**: Capacity to support all projects, and the difficulty of measuring across the whole life cycle of projects and across all projects.

### CAD-3.01.3

- **Questions by theme**: **Green IT:** Are the environmental limits of each stage clearly defined to reduce the ecological impact of data, models and infrastructure? **Regulatory compliance:** Do the risks and limits take into account the legal and regulatory requirements (GDPR, AI Act, sector standards) at each stage of the project? **Social and ethical:** Does the definition of ethical risks guarantee that projects respect the principles of justice, fairness, inclusion and social responsibility?
- **Limitations**: Capacity to support all projects, and the difficulty of measuring across the whole life cycle of projects and across all projects.

### CAD-4.01

- **Why**: Does the deployed AI meet normative frameworks?
- **How to test**: Is a checklist available to cover all the normative elements for ethical and responsible AI?
- **Questions by theme**: **Green IT:** Was the target technical environment designed with a view to reducing its environmental impact, in accordance with the AFNOR Spec 2024? **Regulatory compliance:** Has the risk level of the AI system been classified with regard to the AI Act?
- **Indicators**: Number of checklist entries validated / Number of items in the checklist
- **Limitations**: No limitation if compliance is ensured by design. Otherwise not very applicable to prototypes and advanced R&D, but should be brought back into the version deployed in production for end users.

### CAD-4.02.1

- **Questions by theme**: **Explainability:** Do we have a document describing the functionality of the project's tools? **Social and ethical:** Were the target tools selected according to Sustainable IT/CSR criteria in particular?
- **Indicators**: Yes/No

### CAD-4.02.2

- **Questions by theme**: **Green IT:** Does Sustainable IT monitoring make it possible to challenge the environmental impact of the tools in place? **Explainability:** Do we have up-to-date technical documents on the project's tools?
- **Indicators**: Yes/No

### CAD-4.03

- **Why**: Non-functional requirements (known by the acronym NFR) are requirements that do not directly concern the business features, but the overall characteristics of the system. They can involve demands that may seem to contradict frugality, hence the importance of addressing them as early as possible in the project, in a functional economy approach. Availability: guarantee the required service levels. Reliability: robustness and continuity of processes. Scalability: capacity to absorb current and future volumes. Security: measures and controls to reduce risks Maintainability / Operability: ease of management and operation. IT disaster recovery: Concept of RTO and RPO (recovery time objective) and (Recovery point objective) Performance: response time, throughput, data volumes. Compliance: compliance with standards (taken into account in another criterion) \&lt;/SGU\>
- **Questions by theme**: **Green IT:** Have the non-functional requirements of the AI system been assessed to limit the consumption of resources (computing, memory, energy) to what is strictly necessary for the purpose of the service? **Explainability:** Do the non-functional requirements of the AI system provide for observability and traceability mechanisms that make it possible to explain its technical behaviour to the teams in charge of operating it?

### CAD-4.04

- **Questions by theme**: **Green IT:** Are quantified environmental metrics (energy consumption, carbon footprint, hardware resources) collected and tracked across the whole life cycle of the AI system, with a view to continuous improvement? **Social and ethical:** Does the arrangement for scoping and managing the environmental and ethical performance of the AI system involve the internal and external stakeholders concerned, in a spirit of collective responsibility and transparency towards society?

### CAD-5.01

- **How to test**: Bias detection report on the outputs of the model.
- **Questions by theme**: **Explainability:** Is the AI system able to identify and explain, in a transparent and understandable way, the potential sources of unintentional discrimination in the results it produces? **Social and ethical:** Have representatives of the groups likely to be unintentionally discriminated against by the model been involved in its design and assessment, in order to anticipate and reduce the systemic impacts on these populations?
- **Indicators**: % of AI projects that have had a bias audit / total AI projects
- **Limitations**: May require external tools or consultants for certain forms of indirect discrimination.

### CAD-6.01

- **How to test**: Bias detection report on the datasets.
- **Indicators**: % of AI projects whose datasets have had a bias audit / total AI projects
- **Limitations**: May require external tools or consultants for certain forms of indirect discrimination.

### CAD-6.02

- **Why**: The RGESN stresses the tracking of impacts linked to hosting by highlighting key indicators (geographical location, PUE, WUE, CCDC, ISO) Given the trend towards high resource consumption, apply the RGESN recommendations on hosting to the AI system. In particular, document the environmental data of the infrastructure used for data storage."
- **How to test**: Presence of documentation setting out the key environmental information
- **Questions by theme**: **Green IT:** Are the environmental impacts of the hosting and storage of the AI system's data documented with quantified metrics and updated dynamically according to the changes in data volume over time?
- **Indicators**: PUE, WUE, CUE, location of the data centre, certification
- **Limitations**: Difficulty of collecting data from third parties
- **Use cases**: Define transparently the impact of the infrastructure dedicated to running the AI

### CAD-6.03

- **Why**: The RGESN stresses the tracking of impacts linked to hosting by highlighting key indicators (geographical location, PUE, WUE, CCDC, ISO) Given the trend towards high resource consumption, apply the RGESN recommendations on hosting to the AI system. In particular, document the environmental data of the infrastructure used for data storage."
- **How to test**: Presence of documentation setting out the key environmental information
- **Questions by theme**: **Security:** Are deletions of obsolete or unnecessary data from the AI system carried out in a secure, tracked and logged way, guaranteeing that no residual data is accessible after deletion? **Green IT:** Is a process for regularly purging obsolete or unnecessary data from the AI system in place and documented, making it possible to reduce in practice the environmental footprint linked to the storage and processing of superfluous data?
- **Indicators**: PUE, WUE, CUE, location of the data centre, certification
- **Limitations**: Difficulty of collecting data from third parties
- **Use cases**: Define transparently the impact of the infrastructure dedicated to running the AI

### CAD-6.04

- **Questions by theme**: **Usefulness:** Is the dataset used for the AI system explicitly selected and validated for its relevance to the business need, in order to maximise the quality of the results produced? **Explainability:** Are the selection criteria and the composition of the dataset used by the AI system documented and justified so that all the project's stakeholders can understand and check them? **Model training:** Has the dataset selected to train the AI system been validated for its representativeness and its suitability for the training objective, by checking that there is no selection bias likely to affect the relevance of the model?

### CAD-6.05

- **Limitations**: Difficulty of collecting data from third parties

### CAD-7.01

- **Questions by theme**: **Usefulness:** Does the POC phase include a formal critical review assessing the relevance and actual performance of the chosen model with regard to the business need, before any decision to launch into production? **Green IT:** Does the critical review carried out in the POC phase include an assessment of the environmental footprint of the chosen model, including a comparison with more frugal alternatives before the decision to launch into production?
- **Indicators**: Presence of a stage for reassessing the need in the project scoping

### CAD-7.02

- **Questions by theme**: **Usefulness:** Does observing the actual uses of the service make it possible to identify processing currently carried out by the AI system that could be replaced by more frugal algorithmic approaches, without reducing the value delivered to users?
- **Indicators**: Presence of a stage for reassessing the need in the project scoping

### CAD-8.01

- **Questions by theme**: **Explainability:** Are the differences between the model assessed in the POC and the final model deployed in production documented and explained in an understandable way, making it possible to justify that the conclusions of the POC remain valid for the production version? **Model training:** Was the partial model used in the POC designed and trained so that its performance is representative of that of the full model and can be extrapolated to it, with formal validation of this continuity before deployment in production?

### CAD-8.02

- **Questions by theme**: **Green IT:** Are the usage reviews and technical updates of the AI system subject to a quantified environmental assessment, making it possible to measure and reduce the impact of retraining and update operations on energy consumption and hardware resources? **Social and ethical:** Do the usage reviews and technical updates of the AI system involve the users and stakeholders concerned, in order to assess the social impacts of the planned changes and to guarantee that the fairness and social acceptability of the service are maintained?

### CAD-9.01

- **Questions by theme**: **Green IT:** Does the reference list of environmental impacts cover all the dimensions of the AI project's ecological footprint (energy, carbon, water, materials) with quantified metrics, updated dynamically at each stage of the life cycle? **Regulatory compliance:** Is the reference list of the AI project's environmental impacts designed and maintained so as to meet the applicable environmental reporting obligations, in particular the CSRD directive and the RGESN recommendations, and can it be produced during an audit?

### CAD-9.02

- **Questions by theme**: **Security:** Does the breakdown into independent modules make it possible to isolate and contain any failures, and have the interactions between modules been assessed to make sure that they do not introduce additional security risks? **Explainability:** Does the breakdown of the model into independent modules improve the ability to explain and trace the contribution of each module to the results produced by the AI system, making its operation more transparent and interpretable for teams and users?

</details>

## User experience family in plain language

22 December 2026. We rewrote 6 sheets: question, why, example and test. The test of UX-1.03.1, UX-1.03.2, UX-1.03.3, UX-1.03.4 does not change. We also simplified the questions by theme, the indicators and the limitations of the family. The examples are invented.

| Sheet | Before | After |
|---|---|---|
| [UX-1.01](/en/v2/ux-1-01/) | Has a statement of ethical and responsible commitment been written? | Do we publish a statement on our ethical commitments and on how the AI works? |
| [UX-1.02](/en/v2/ux-1-02/) | Depending on the precision wanted for the result, does the user have access to the AI's settings to make it easier to get started? | Can the user adjust the AI to the level of precision they need? |
| [UX-1.03.1](/en/v2/ux-1-03-1/) | Have people been informed that an AI system is interacting with humans? | Do we tell the person clearly that they are talking to an AI? |
| [UX-1.03.2](/en/v2/ux-1-03-2/) | Can everyone freely choose not to be subject to profiling or to practices that change their behaviour? | Can people refuse profiling and techniques that influence behaviour? |
| [UX-1.03.3](/en/v2/ux-1-03-3/) | Is the user informed of the emotional analysis? | Do we warn the user when the AI analyses their emotions? |
| [UX-1.03.4](/en/v2/ux-1-03-4/) | Is there a statement or labelling of the results produced by the AI to indicate their artificial origin? | Do we indicate that a text, an image or a sound was produced by an AI? |

<details>
<summary>Original texts of the User experience family</summary>

### UX-1.01

- **Why**: Is the statement accessible to all users? Transparency about the context, the size of the models and its content, to make it easier for the user to understand the system.
- **How to test**: Presence of the statement
- **Questions by theme**: **Explainability:** Is the statement clear and understandable for all stakeholders, internal and external? **Regulatory compliance:** Does the statement comply with the applicable legal and regulatory obligations (GDPR, AI Act, sector standards)? **Social and ethical:** Does the statement help to guarantee fairness, transparency, responsibility and the protection of users in the use of AI systems?
- **Indicators**: Yes/No
- **Limitations**: No standard, therefore no formal validity

### UX-1.02

- **Why**: Does the user have control over the AI?
- **How to test**: Does the user have access to settings tools to interact with the AI and adjust the relevance of the answer
- **Questions by theme**: **Usefulness:** Does access to the settings enable the user to obtain results suited to their needs while improving the experience and the effectiveness of the AI system? **Model training:** Are the settings options taken into account from the design and training of the models, to guarantee reliable and adaptable results?
- **Indicators**: Yes/No
- **Limitations**: Adjusting the settings versus the need for precision: not easy to calibrate, either for the user or at the design stage

### UX-1.03.1

- **Why**: Need for transparency. Ban on manipulating people through subliminal techniques acting on their unconscious or on exploiting the vulnerabilities of vulnerable groups. Ban on AI-based social scoring and the use of real-time remote biometric identification in publicly accessible spaces for law enforcement purposes. Are the references of the sources (copyright) visible?
- **Questions by theme**: **Usefulness:** Does the information about the interaction with an AI system bring value in terms of transparency, trust and understanding for users? **Explainability:** Can users understand clearly that they are interacting with an AI system and what the implications are? **Regulatory compliance:** Does the information provided comply with the legal and regulatory requirements (GDPR, AI Act, user rights)?
- **Indicators**: Yes/No
- **Limitations**: No standard, therefore no formal validity

### UX-1.03.2

- **Why**: Need for transparency. Ban on manipulating people through subliminal techniques acting on their unconscious or on exploiting the vulnerabilities of vulnerable groups. Ban on AI-based social scoring and the use of real-time remote biometric identification in publicly accessible spaces for law enforcement purposes. Are the references of the sources (copyright) visible?
- **Questions by theme**: **Usefulness:** Does the possibility of refusing profiling or other practices help to guarantee a responsible and beneficial use of AI systems? **Explainability:** Can individuals understand clearly their rights and the consequences of their choice concerning profiling or practices influencing their behaviour? **Regulatory compliance:** Does the consent or refusal mechanism comply with the legal and regulatory requirements (GDPR, AI Act, sector standards)?
- **Indicators**: Yes/No
- **Limitations**: No standard, therefore no formal validity

### UX-1.03.3

- **Why**: Need for transparency. Ban on manipulating people through subliminal techniques acting on their unconscious or on exploiting the vulnerabilities of vulnerable groups. Ban on AI-based social scoring and the use of real-time remote biometric identification in publicly accessible spaces for law enforcement purposes. Are the references of the sources (copyright) visible?
- **Questions by theme**: **Explainability:** Can the user understand, in a clear and comprehensible way, that their emotions are being analysed and how this data is used? **Regulatory compliance:** Does the information given to the user comply with the legal and regulatory obligations (GDPR, AI Act, sector standards) on consent and data protection? **Social and ethical:** Does the information given guarantee respect for ethics, autonomy, dignity and the protection of users against emotional manipulation?
- **Indicators**: Yes/No
- **Limitations**: No standard, therefore no formal validity

### UX-1.03.4

- **Why**: Need for transparency. Ban on manipulating people through subliminal techniques acting on their unconscious or on exploiting the vulnerabilities of vulnerable groups. Ban on AI-based social scoring and the use of real-time remote biometric identification in publicly accessible spaces for law enforcement purposes. Are the references of the sources (copyright) visible?
- **Questions by theme**: **Green IT:** Does the introduction of this labelling take into account the environmental impacts linked to the processes associated with producing and distributing the AI results? **Explainability:** Can the user understand, in a clear and obvious way, that the results are generated by an AI system? **Regulatory compliance:** Does the statement or labelling comply with the legal and regulatory obligations (GDPR, AI Act, sector standards) concerning transparency and user information?
- **Indicators**: Yes/No
- **Limitations**: No standard, therefore no formal validity

</details>

## User interface family in plain language

22 December 2026. We rewrote 5 sheets: question, why, example and test. We also simplified the questions by theme, the indicators and the limitations of the family. The examples are invented.

| Sheet | Before | After |
|---|---|---|
| [FRT-1.01](/en/v2/frt-1-01/) | Have the AI's results, bias and variances been analysed and checked? | Do we check the AI's results before launch, then regularly? |
| [FRT-1.02](/en/v2/frt-1-02/) | Have processes and guides for the explainability of results, and the automation of explainability in dashboards, been put in place? | Do we help users understand the AI's results, with a guide or a dashboard? |
| [FRT-1.03](/en/v2/frt-1-03/) | Have the legal and ethical responsibility for the AI's result, and the needs for human intervention in order to use this result, been identified? | Do we know who is responsible for an AI result, and when a person must step in? |
| [FRT-1.04](/en/v2/frt-1-04/) | Have watermarks been introduced into the results to tell human production from AI production? | Do we add a watermark to recognise content produced by the AI? |
| [FRT-2.01](/en/v2/frt-2-01/) | Can the interface be used by people with various disabilities? | Can people with disabilities use the interface? |

**Sections removed**, because they were copied from another sheet, unrelated to the question or replaced by the example: [FRT-1.04](/en/v2/frt-1-04/) (limitations).

<details>
<summary>Original texts of the User interface family</summary>

### FRT-1.01

- **Why**: Which compliance criteria are taken into account before deployment? The criteria are to be built into the process for keeping the AI service in operational condition, and not only run during the acceptance testing of the model.
- **How to test**: Is the compliance assessment against a reference checklist in place?
- **Questions by theme**: **Explainability:** Are the results, bias and variances documented and presented in an understandable way for stakeholders? **Model training:** Are bias and variances identified and corrected from the learning and training phase of the models, to guarantee the quality of the results?
- **Indicators**: Compliant criteria / Available criteria
- **Limitations**: The assessment must be set up and budgeted for very early in the running of the project, and reviewed periodically.

### FRT-1.02

- **Why**: Is misuse anticipated? Is the explainability of the results possible continuously, and can it evolve?
- **How to test**: Access to the resources of the explainability processes and guides. The updates of the processes and guides, and their frequency.
- **Questions by theme**: **Explainability:** Do the processes and guides make the decisions and results of AI systems understandable and transparent for stakeholders? **Model training:** Are the explainability tools and processes built in from the design and training phases of the models, to guarantee continuous traceability and understanding?
- **Indicators**: Existence of the guides and how often they are updated

### FRT-1.03

- **Why**: What responsibility is associated with the level of risk (high risk) as defined in the AI Act (EU) or in relation to the criteria for trustworthy AI? Is a RACI suited to AI in place?
- **How to test**: Is a document setting out responsibilities available and kept up to date?
- **Questions by theme**: **Explainability:** Are the legal and ethical responsibilities and the points of human intervention clearly explained and understandable for users and stakeholders? **Model training:** Are the needs for human intervention taken into account from the design and training of the models, to guarantee responsible and secure use? **Regulatory compliance:** Does the definition of responsibilities and interventions comply with the legal and regulatory obligations (GDPR, AI Act, sector standards)? **Social and ethical:** Does identifying responsibility and the human role help to guarantee ethics, security, fairness and the protection of users when the AI's results are used?
- **Limitations**: Diverted use would be hard to classify, and can responsibility be incurred in this case.

### FRT-1.04

- **Why**: Systematically introduce watermarks into sufficiently long and elaborate LLM results, to tell the production of a machine from that of a human author. Research on watermarks must be simplified
- **How to test**: For images, see also steganography techniques
- **Questions by theme**: **Explainability:** Can stakeholders understand clearly that the results contain codes distinguishing AI from human production? 5 **Model training:** Are watermarks built in from the design and training of the models, to guarantee their reliability and traceability?
- **Limitations**: Diverted use would be hard to classify, and can responsibility be incurred in this case.

### FRT-2.01

- **Why**: The RGESN promotes digital accessibility as a fundamental element of inclusion.
- **How to test**: Accessibility audit (RGAA or WCAG), tests with users with disabilities.
- **Questions by theme**: **Regulatory compliance:** Does the interface of the AI system comply with the applicable regulatory standards for digital accessibility, in particular the RGAA, WCAG 2.1 and the European directive on the accessibility of digital products and services? **Social and ethical:** Have people with disabilities been involved in the design and testing of the interface of the AI system, in order to guarantee real equality of access to the service and the absence of discrimination against them?
- **Limitations**: Resources and expertise needed; long-term maintenance effort.

</details>

## Technical foundation family in plain language

22 December 2026. We rewrote 7 sheets: question, why, example and test. We also simplified the questions by theme, the indicators and the limitations of the family. The examples are invented.

| Sheet | Before | After |
|---|---|---|
| [BCK-1.01](/en/v2/bck-1-01/) | Do we provide developers with tools and methods to assess the security and robustness of AI applications against threats? | Do we give developers tools to test the security and robustness of the AI? |
| [BCK-1.02](/en/v2/bck-1-02/) | Do we favour the languages and frameworks that limit environmental impacts? | Do we choose programming languages and development tools that consume less? |
| [BCK-2.01](/en/v2/bck-2-01/) | Do we make models as light as possible and use, where possible, pre-trained algorithms whose impacts have been checked? | Do we take the lightest possible model, already trained if possible? |
| [BCK-2.02](/en/v2/bck-2-02/) | Has the quality of the AI's training corpus been validated, in particular for results coming from another AI? | Do we check the quality of the training data, especially data produced by another AI? |
| [BCK-2.03](/en/v2/bck-2-03/) | Does the training corpus respect a balance between languages, for a multilingual and multicultural model? | Are the users' languages and cultures present enough in the training data? |
| [BCK-4.01](/en/v2/bck-4-01/) | Are all the sources used to build the AI traced, and third-party components checked? | Do we keep a record of all the AI's sources, and do we check external components? |
| [BCK-5.01](/en/v2/bck-5-01/) | Is the useful data mapped and reduced to what is necessary over the whole life cycle? | Do we know which data the AI uses, and do we limit it to what is necessary? |

**Sections removed**, because they were copied from another sheet, unrelated to the question or replaced by the example: [BCK-3.01.2](/en/v2/bck-3-01-2/) (limitations).

<details>
<summary>Original texts of the Technical foundation family</summary>

### BCK-1.01

- **Why**: Is the algorithm consistent with its objective, does the algorithm meet security standards to limit the manipulation of models?
- **How to test**: Assessment tools with a recognised reputation are made available and used, the assessment rules are governed
- **Questions by theme**: **Security:** Do these tools make it possible to detect, prevent and correct effectively the potential vulnerabilities and threats affecting AI applications? **Green IT:** Does the use of these tools take into account the environmental impact of the tests and assessments (energy consumption, resources)?
- **Indicators**: Number of tools made available for security and number of tools for robustness
- **Limitations**: Pure R&D with no production objective is not covered.

### BCK-1.02

- **Why**: Is responsible design addressed, including in the choice of solutions and the training of the available models?
- **How to test**: The availability of a reliable measurement
- **Questions by theme**: **Security:** Does the choice of technology take into account the security and robustness of the systems while minimising the environmental impact? **Green IT:** Do the languages and frameworks selected actually make it possible to reduce the energy consumption and carbon footprint of AI systems?
- **Indicators**: Cumulative impacts over a period, resources consumed (CPU, GPU, ...)
- **Limitations**: Scientific maturity is still developing

### BCK-2.01

- **Why**: Is the simplicity of the models a priority, and if that is not possible, are the algorithms chosen for their reduced impacts?
- **How to test**: The data is "close" to where it is used (development, training), complexity index of the models. Which model size best meets the need. The optimisations made to gain the last thousandth of accuracy are often the most costly.
- **Questions by theme**: **Usefulness:** Does making the models lighter improve the efficiency, speed and accessibility of AI systems without degrading the quality of the results? **Green IT:** Does applying techniques to make models lighter (pruning, distillation, TinyML…) help to reduce the energy footprint and resource consumption of the AI system? **Model training:** Are reduction and transfer learning methods built in from the training phase to optimise performance while controlling bias and data quality?
- **Indicators**: Complexity index

### BCK-2.02

- **Why**: False or imprecise information produced by AI systems could be used to feed the training corpora of new language models
- **How to test**: Are the validation procedures explicit and controlled?
- **Questions by theme**: **Explainability:** Are the criteria and methods for validating the quality of the corpus documented and understandable for stakeholders? **Model training:** Is the training corpus, including data from other AIs, systematically assessed for quality before the model is trained?

### BCK-2.03

- **Why**: The data used to train AI systems is generally multilingual. But the machine learning corpora for pre-training language models contain a far higher proportion of data in English than of data in any other language. This leads to bias in cultural representation
- **How to test**: Is there a linguistic distribution of the corpus that is accessible to all?
- **Questions by theme**: **Usefulness:** Does taking into account proportionality between languages and a multicultural model bring added value by improving the relevance and fairness of the results produced by the AI? **Explainability:** Are the linguistic and cultural choices of the training corpus documented and understandable, to explain the limits or behaviours of the model? **Model training:** Is the training corpus built with a balanced distribution of languages and cultural contexts from the design and training phase of the model?

### BCK-3.01.1

- **Questions by theme**: **Explainability:** Are the models, data and corpora made available documented well enough to allow third parties to understand, reuse and assess them? **Model training:** Have the published models and datasets been checked to guarantee quality, representativeness and the absence of bias in the training phases?
- **Indicators**: Yes/No
- **Limitations**: Type of licence associated with the open source, which can be restrictive. Difficulties in retrieving the data. Commercial restrictions

### BCK-3.01.2

- **Questions by theme**: **Green IT:** Is the energy footprint of the AI system assessed, monitored and documented in order to reduce its environmental impact? **Social and ethical:** Does the documentation help to guarantee that the AI system respects ethical values, sustainability, fairness and social responsibility?
- **Indicators**: Yes/No
- **Limitations**: Type of licence associated with the open source, which can be restrictive. Difficulties in retrieving the data. Commercial restrictions

### BCK-4.01

- **Why**: Are the documented sources of the components of an AI, from an ethical and responsible point of view, available and verified / verifiable?
- **How to test**: Is it verifiable and verified?
- **Questions by theme**: **Security:** Do these practices make it possible to prevent the risks linked to integrating malicious, vulnerable or unreliable components into AI systems? **Green IT:** Does the management of sources and third-party components take into account the environmental impact of the dependencies and of their use in the AI system?
- **Limitations**: Restrictions on access to source code are frequent, this should at least be reported

### BCK-5.01

- **Why**: Are data volumes and quality anticipated in order to limit the data footprint (environment and personal data)?
- **How to test**: Calculation of the data volume / uses ratio
- **Questions by theme**: **Security:** Do these practices help to reduce the risks linked to data security and confidentiality over the whole life cycle? **Green IT:** Do data minimisation and optimisation make it possible to reduce the environmental footprint linked to the storage, transport and processing of data?
- **Indicators**: Volume / use ratio
- **Limitations**: The data volume threshold is difficult to grasp as regards its impact on improving the quality of the result.

</details>

## Duplicates removed in eleven groups

22 December 2026. In the workbook, several sheets shared the same why, the same test or the same use case. Each one now has its own, with an example. V2 goes from 84 to 82 criteria.

We invented the examples from common work situations. We also rewrote those of STR-3.03 to STR-3.07, BCK-5.02 and CAD-6.05. Have you experienced a similar case? [Suggest it](/en/contribuer/), with no name or detail that identifies anyone.

**Two sheets merged**, because they asked the same question as another one. Their numbers will not be reused.

| Sheet removed | Question | Merged into |
|---|---|---|
| STR-1.02.3 | Do we embark on a project while being aware of its durability? | [STR-1.02.1](/en/v2/str-1-02-1/) |
| STR-1.02.4 | Are the developments transferable to other projects? | [STR-1.02.2](/en/v2/str-1-02-2/) |

**Questions rewritten in plain language.** The sheet keeps the original text.

| Sheet | Before | After |
|---|---|---|
| [STR-1.02.2](/en/v2/str-1-02-2/) | Is the project defined so as to maximise the transferability and durability of the solution? | Can the solution be reused in other projects? |
| [STR-1.03.3](/en/v2/str-1-03-3/) | Is an alternative to the "all-algorithm" approach assessed, with a scoring of the achievable results? | Have we compared several AIs to choose the least energy-hungry one that meets the need? |
| [STR-1.02.1](/en/v2/str-1-02-1/) | Is the durability (vs obsolescence) of the solution assessed? | Is the solution built to last? |
| [STR-1.03.1](/en/v2/str-1-03-1/) | Is the need validated, useful and aligned with one of the SDGs? | Do we really need this project, and does it serve one of the SDGs? |
| [STR-1.03.2](/en/v2/str-1-03-2/) | Can a technique that is less energy-hungry and more deterministic than AI meet the need? | Can the need be met without AI, with a simpler tool? |
| [STR-1.05.1](/en/v2/str-1-05-1/) | Is an ethics & environmental committee set up? | Does a committee watch over ethics and the environment? |
| [STR-1.05.2](/en/v2/str-1-05-2/) | Are the ethics, professional conduct, traceability of sources and purpose of the AI monitored? | Do we check that the AI still respects its purpose and its rules, and where its sources come from? |
| [STR-1.05.3](/en/v2/str-1-05-3/) | Are the multidisciplinary leads identified and integrated into CSR governance? | Do leads from several professions follow the AI, in connection with the CSR approach? |
| [STR-2.01.1](/en/v2/str-2-01-1/) | Is data governance set up? | Do we know who is responsible for the data and which rules apply? |
| [STR-2.01.2](/en/v2/str-2-01-2/) | Are the security, confidentiality and ethical risks related to data identified across the whole life cycle? | Do we know the risks related to the data, from collection to deletion? |
| [STR-4.01](/en/v2/str-4-01/) | Is multi-stakeholder AI governance consulted for every AI system, from the experimentation phase onwards? | Is the AI governance body asked for its opinion before each trial? |
| [STR-4.02](/en/v2/str-4-02/) | Does a process for controlling the creation and use of AI prevent “shadow AI”? | Do we identify AI used without authorisation (“shadow AI”)? |
| [STR-4.03](/en/v2/str-4-03/) | Does AI governance frame the uses: security, technical consistency, regulations, good practices? | Does the AI governance body check the tools already in service? |
| [STR-5.01](/en/v2/str-5-01/) | Does the charter define the framework and any restrictions on the uses of AI systems? | Does the charter say what can be done with AI and what is forbidden? |
| [STR-5.02](/en/v2/str-5-02/) | Are the objectives to be reached by implementing an AI system formalised and shared? | Are the objectives of the AI project written down and known to everyone? |
| [STR-5.03](/en/v2/str-5-03/) | Are the risks and responsibilities linked to the use of an AI system clearly stated and circulated? | Do users know the risks of AI and the person to alert? |
| [CAD-2.01.1](/en/v2/cad-2-01-1/) | Is an eligibility matrix for the 7 key requirements for trustworthy AI in place? | Do we check each project against a checklist of the 7 key requirements for trustworthy AI? |
| [CAD-2.01.2](/en/v2/cad-2-01-2/) | Are transparency, ethics, fair, security, explainability, robustness, data governance and private data taken into account? | Is the system really transparent, fair, secure, explainable and respectful of personal data? |
| [CAD-3.01.1](/en/v2/cad-3-01-1/) | Are all the stages of the project life cycle, from data collection to end of life, defined? | Have we planned every stage of the project, from data collection to shutting down the service? |
| [CAD-3.01.2](/en/v2/cad-3-01-2/) | What are the means to minimise the environmental and societal impact of each unit process? | Do we act at each stage to reduce the impacts on the environment and society? |
| [CAD-3.01.3](/en/v2/cad-3-01-3/) | Are the environmental limits and the ethical/regulatory risks of each stage defined? | Have we set limits not to be exceeded at each stage? |
| [CAD-4.02.1](/en/v2/cad-4-02-1/) | Is the catalogue of tools compiled and made available? | Is there a list of the tools that teams can use? |
| [CAD-4.02.2](/en/v2/cad-4-02-2/) | Do we monitor the tools in order to benefit from the latest methodological and technical advances? | Do we regularly check whether better tools exist? |
| [CAD-6.05](/en/v2/cad-6-05/) | Do we apply the recommendations of a hosting framework, such as the RGESN, to the data of the AI system? | Do we follow hosting rules, such as those of the RGESN, for the AI's data? |
| [CAD-7.01](/en/v2/cad-7-01/) | Does the proof of concept (POC) phase include a critical review of the chosen model before the decision to launch into production? | Do we review the model again after the trial, before launching it? |
| [CAD-7.02](/en/v2/cad-7-02/) | Does the actual use of the service show that a more frugal technology than AI could handle part of the processing? | Can we remove AI from certain tasks and do them more simply? |
| [CAD-8.02](/en/v2/cad-8-02/) | Do the usage reviews and updates re-examine the relevance of the model with regard to its benefits and impacts? | At each update, do we check that the model is still worth what it consumes? |
| [BCK-3.01.1](/en/v2/bck-3-01-1/) | Do we share the machine learning models, the non-sensitive data and a test set as open source? | Do we share the model, the non-sensitive data and a test set as open source? |
| [BCK-3.01.2](/en/v2/bck-3-01-2/) | Are the energy footprint and the ethical values/terms of use... documented? | Does the documentation state what the model consumes and its rules of use? |

**Sheets rewritten**: [STR-1.02.1](/en/v2/str-1-02-1/), [STR-1.02.2](/en/v2/str-1-02-2/), [STR-1.03.1](/en/v2/str-1-03-1/), [STR-1.03.2](/en/v2/str-1-03-2/), [STR-1.03.3](/en/v2/str-1-03-3/), [STR-1.05.1](/en/v2/str-1-05-1/), [STR-1.05.2](/en/v2/str-1-05-2/), [STR-1.05.3](/en/v2/str-1-05-3/), [STR-2.01.1](/en/v2/str-2-01-1/), [STR-2.01.2](/en/v2/str-2-01-2/), [STR-4.01](/en/v2/str-4-01/), [STR-4.02](/en/v2/str-4-02/), [STR-4.03](/en/v2/str-4-03/), [STR-5.01](/en/v2/str-5-01/), [STR-5.02](/en/v2/str-5-02/), [STR-5.03](/en/v2/str-5-03/), [CAD-2.01.1](/en/v2/cad-2-01-1/), [CAD-2.01.2](/en/v2/cad-2-01-2/), [CAD-3.01.1](/en/v2/cad-3-01-1/), [CAD-3.01.2](/en/v2/cad-3-01-2/), [CAD-3.01.3](/en/v2/cad-3-01-3/), [CAD-4.02.1](/en/v2/cad-4-02-1/), [CAD-4.02.2](/en/v2/cad-4-02-2/), [CAD-7.01](/en/v2/cad-7-01/), [CAD-7.02](/en/v2/cad-7-02/), [CAD-8.02](/en/v2/cad-8-02/), [BCK-3.01.1](/en/v2/bck-3-01-1/), [BCK-3.01.2](/en/v2/bck-3-01-2/).

The Green IT question “Will the project be easily transferable?” is removed from [STR-1.02.2](/en/v2/str-1-02-2/): it repeated the main question.

<details>
<summary>Original texts of the eleven groups</summary>

### STR-1.02.1 to STR-1.02.4

- **Why**, STR-1.02.1, STR-1.02.2, STR-1.02.3, STR-1.02.4: Have we maximised the durability of the solution, in order to avoid additional costs (financial and environmental) in the future, and the transferability of the AI solution, so that it can be reused for other applications or on other projects
- **How to test**, STR-1.02.1, STR-1.02.2, STR-1.02.3, STR-1.02.4: Is each stage durable and transferable in nature? If not, have I reused existing elements that are durable and reusable by design?

### STR-1.03.1 to STR-1.03.3

- **Why**, STR-1.03.1: Are there no other, less energy-hungry alternatives that meet the customer's need (statistics?)?
- **How to test**, STR-1.03.1, STR-1.03.2, STR-1.03.3: Grid of need versus options
- **Why**, STR-1.03.2: Explanation: can the subject be dealt with using an alternative method to AI?
- **Why**, STR-1.03.3: Explanation: Can the subject be dealt with using less energy-hungry AIs? Are there no other, less energy-hungry alternatives that meet the customer's need (statistics?)?

### STR-1.05.1 to STR-1.05.3

- **Why**, STR-1.05.1, STR-1.05.2, STR-1.05.3: Have contacts who are easy to identify and set up an easily identifiable, inclusive and multidisciplinary team. Their role will be to manage emergent behaviours and the maintenance of the AI. A role equivalent to that of the chatbot master who moderates a 'classic' bot.
- **How to test**, STR-1.05.1, STR-1.05.2, STR-1.05.3: Non-negotiable minimum list: lawyer / CSR or Sustainable IT

### STR-2.01.1 to STR-2.01.2

- **Why**, STR-2.01.1, STR-2.01.2: Is data governance over the whole life cycle established as a prerequisite?
- **How to test**, STR-2.01.1, STR-2.01.2: Is there a reference document?

### STR-4.01 to STR-4.03

- **Why**, STR-4.01, STR-4.02, STR-4.03: Users and business teams have more and more AI tools available to build things that meet a specific need. These practices, when not framed by AI governance, can create security flaws, gaps in regulatory monitoring, technical debt that is out of control, and finally duplicated features requiring financial over-investment and causing exponential energy / environmental impacts
- **How to test**, STR-4.01, STR-4.02, STR-4.03: A charter of good AI practices is circulated, with a process for the AI governance body to approve deployments by and for the business teams
- **Use cases**, STR-4.01, STR-4.02, STR-4.03: Framing "VIBE CODING" Application generation by business teams

### STR-5.01 to STR-5.03

- **Why**, STR-5.01, STR-5.02, STR-5.03: In the various use cases identified, it seems important to bring out a nuance on the purpose of the AI system and the way it is provided. For example, are we implementing a general-purpose AI that will deal with “on-demand” user needs (for example making a chat available in the organisation: CHATGPT, GEMINI, ...), in which case the uses are unpredictable, difficult to frame and could multiply quickly. Or are we implementing an AI system intended to meet a targeted business need (for example implementing an AI for stock control and forecasting), in which case the uses are under control. In this respect, the INR provides an open-access charter on AI
- **How to test**, STR-5.01, STR-5.02, STR-5.03: The uses are defined
- **Use cases**, STR-5.01, STR-5.02, STR-5.03: Deployment of AI in an organisation to respond to a "try & learn" request

### CAD-2.01.1 to CAD-2.01.2

- **Why**, CAD-2.01.1, CAD-2.01.2: Do we apply the European regulation on AI (AI Act), in force since August 2024 and applicable in stages, to high-risk AI systems (biometrics, ...)? The eligibility matrix does not exist yet, but frameworks are starting to emerge, are they followed?
- **How to test**, CAD-2.01.1, CAD-2.01.2: Is the matrix applied to all AIs, with adjustments according to the risk? Is a trust index planned and displayed?
- **Use cases**, CAD-2.01.1, CAD-2.01.2: Identification of the legal risk to assess the project risk

### CAD-3.01.1 to CAD-3.01.3

- **Why**, CAD-3.01.1, CAD-3.01.2, CAD-3.01.3: Are the frugality of the AI and the ethical risks taken into account, in the same way as for all IT processing?
- **How to test**, CAD-3.01.1, CAD-3.01.2, CAD-3.01.3: Is the documentation available? Is the review checklist (good practices) made available to projects?

### CAD-4.02.1 to CAD-4.02.2

- **Why**, CAD-4.02.1, CAD-4.02.2: Is the catalogue of components, procedures and tools presenting the Sustainable IT issues available and up to date? Record the arguments accepted when choices are made.
- **How to test**, CAD-4.02.1, CAD-4.02.2: Is there a reference document, how often is it reviewed?
- **Use cases**, CAD-4.02.1, CAD-4.02.2: Close to enterprise architecture / IT landscape planning approaches

### CAD-7.01 to CAD-8.02

- **Why**, CAD-7.01, CAD-7.02, CAD-8.02: The RGESN notes that the added value of the training phase must be reviewed regularly by relating it to the need
- **How to test**, CAD-7.01, CAD-7.02, CAD-8.02: document the link with the features of the service and the reasons explaining why a training phase needs to be included (criterion 9.1)
- **Use cases**, CAD-7.01, CAD-7.02: Avoid retraining phases

### BCK-3.01.1 to BCK-3.01.2

- **Why**, BCK-3.01.1, BCK-3.01.2: Awareness among designers of the risks & benefits of openness. Accompany the open source sharing of the model with information that allows it to be used at a lower environmental cost (measurement of the model's consumption in other use cases, good practices for its use, etc.)
- **How to test**, BCK-3.01.1, BCK-3.01.2: Is Sustainable IT documentation associated with the open source model?

</details>

## Tests, indicators and definitions

22 December 2026.

| Sheet | Item | Before | After |
|---|---|---|---|
| [CAD-5.01](/en/v2/cad-5-01/) | Test | Bias detection report on datasets and model outputs. | Bias detection report on the model's outputs. |
| [CAD-6.01](/en/v2/cad-6-01/) | Test | Bias detection report on datasets and model outputs. | Bias detection report on the datasets. |
| [CAD-6.01](/en/v2/cad-6-01/) | Indicator | % of AI projects with a bias audit / total AI projects | % of AI projects whose datasets have had a bias audit / total AI projects |
| [CAD-5.01](/en/v2/cad-5-01/) | Why | The RGESN stresses the detection of bias from the first stages of the project. | Sentence removed: the 2024 RGESN does not mention bias. To be completed. |
| [CAD-6.01](/en/v2/cad-6-01/) | Why | The RGESN stresses the detection of bias from the first stages of the project. | Sentence removed: the 2024 RGESN does not mention bias. To be completed. |
| [STR-6.07](/en/v2/str-6-07/) | Test | Update of jobs and skills planning (GPEC). Update of the risk management table. Update of the single occupational risk assessment document | Does each profile have training adapted to its use of AI? Is the tracking of training documented for each employee concerned? |
| [STR-6.07](/en/v2/str-6-07/) | Indicator | risk management: severity scoring | Share of the employees concerned who have completed the training planned for their profile (in %) |
| [STR-6.08](/en/v2/str-6-08/) | Test | Update of jobs and skills planning (GPEC). Update of the risk management table. Update of the single occupational risk assessment document | Is the risk management table updated after each regulatory change picked up by the monitoring? Does each update state its date, the text concerned and the decision taken? |
| [UX-1.03.1](/en/v2/ux-1-03-1/) | Test | Does this code of good conduct exist? | Does the user learn, at the start of the exchange at the latest, that they are interacting with an AI system? |
| [UX-1.03.2](/en/v2/ux-1-03-2/) | Test | Does this code of good conduct exist? | Does the user find without help how to refuse profiling, and does the service apply this refusal? |
| [UX-1.03.3](/en/v2/ux-1-03-3/) | Test | Does this code of good conduct exist? | Does the user receive this information before any analysis of their emotions? |
| [UX-1.03.4](/en/v2/ux-1-03-4/) | Test | Does this code of good conduct exist? | Do the results produced by the AI carry a visible label stating their artificial origin? |
| [BCK-2.03](/en/v2/bck-2-03/) | Indicator | Complexity index | Share of each language in the training corpus (in %) |
| [CAD-2.01.1](/en/v2/cad-2-01-1/) | Why | Do we anticipate the forthcoming European regulation for high-risk AI systems (biometrics, ...)? | Do we apply the European regulation on AI (AI Act), in force since August 2024 and applicable in stages, to high-risk AI systems (biometrics, ...)? |
| [CAD-2.01.2](/en/v2/cad-2-01-2/) | Why | Do we anticipate the forthcoming European regulation for high-risk AI systems (biometrics, ...)? | Do we apply the European regulation on AI (AI Act), in force since August 2024 and applicable in stages, to high-risk AI systems (biometrics, ...)? |
| [Glossary](/en/glossaire/) | NFR | No Functional Requirement (non-functional requirements) specify the standards and qualities that a system must meet to work effectively | Non-Functional Requirement: a non-functional requirement specifies the standards and qualities that a system must meet to work effectively. |
| [Glossary](/en/glossaire/) | PUE | Power Usage Effectiveness, which enables the performance of a data centre by comparing the incoming electricity and the actual consumption of the servers | Power Usage Effectiveness: ratio between the total electricity consumed by a data centre and that consumed by its IT equipment alone. The closer it is to 1, the more efficient the data centre. |
| [Glossary](/en/glossaire/) | Green Claim | Address of the Commission's page, with no definition | Environmental claim: a statement by a company about the effect of a product, a service or its activity on the environment. The European Commission presented a [proposal for a directive](https://environment.ec.europa.eu/topics/circular-economy-topics/green-claims_en) on this subject in March 2023. |

## Questions shortened

22 December 2026. The questions are 150 characters long at most. The sheet keeps the original text under “Full wording”.

| Sheet | Question after |
|---|---|
| [BCK-1.01](/en/v2/bck-1-01/) | Do we provide developers with tools and methods to assess the security and robustness of AI applications against threats? |
| [BCK-1.02](/en/v2/bck-1-02/) | Do we favour the languages and frameworks that limit environmental impacts? |
| [BCK-2.01](/en/v2/bck-2-01/) | Do we make models as light as possible and use, where possible, pre-trained algorithms whose impacts have been checked? |
| [BCK-2.03](/en/v2/bck-2-03/) | Does the training corpus respect a balance between languages, for a multilingual and multicultural model? |
| [BCK-3.01.1](/en/v2/bck-3-01-1/) | Do we share the machine learning models, the non-sensitive data and a test set as open source? |
| [BCK-4.01](/en/v2/bck-4-01/) | Are all the sources used to build the AI traced, and third-party components checked? |
| [BCK-5.01](/en/v2/bck-5-01/) | Is the useful data mapped and reduced to what is necessary over the whole life cycle? |
| [CAD-2.01.1](/en/v2/cad-2-01-1/) | Is an eligibility matrix for the 7 key requirements for trustworthy AI in place? |
| [CAD-2.02](/en/v2/cad-2-02/) | Do we have up-to-date technical compliance documentation for internal components and those of suppliers? |
| [CAD-3.01.1](/en/v2/cad-3-01-1/) | Are all the stages of the project life cycle, from data collection to end of life, defined? |
| [CAD-4.01](/en/v2/cad-4-01/) | Are standards, regulations and good practice checklists used as a reference? |
| [CAD-4.02.2](/en/v2/cad-4-02-2/) | Do we monitor the tools in order to benefit from the latest methodological and technical advances? |
| [CAD-4.04](/en/v2/cad-4-04/) | Do we manage the environmental and ethical performance of the AI system throughout its life cycle? |
| [CAD-6.02](/en/v2/cad-6-02/) | Are the environmental impacts of data hosting and storage documented and tracked over time? |
| [CAD-6.03](/en/v2/cad-6-03/) | Are obsolete or unnecessary data tracked and deleted? |
| [CAD-6.04](/en/v2/cad-6-04/) | Do you use a targeted dataset suited to the business need? |
| [CAD-7.01](/en/v2/cad-7-01/) | Does the proof of concept (POC) phase include a critical review of the chosen model before the decision to launch into production? |
| [CAD-7.02](/en/v2/cad-7-02/) | Does the actual use of the service show that a more frugal technology than AI could handle part of the processing? |
| [CAD-8.01](/en/v2/cad-8-01/) | Is the model assessed in the proof of concept (POC) really the one that will be deployed in production? |
| [CAD-8.02](/en/v2/cad-8-02/) | Do the usage reviews and updates re-examine the relevance of the model with regard to its benefits and impacts? |
| [CAD-9.01](/en/v2/cad-9-01/) | Is a reference list of the environmental impacts of the AI project created and maintained? |
| [CAD-9.02](/en/v2/cad-9-02/) | Are complex models broken down into smaller, independent modules? |
| [STR-1.01](/en/v2/str-1-01/) | Are the Sustainable Development Goals (SDGs) covered identified, and is the service consistent with them? |
| [STR-1.03.1](/en/v2/str-1-03-1/) | Is the need validated, useful and aligned with one of the SDGs? |
| [STR-1.03.2](/en/v2/str-1-03-2/) | Can a technique that is less energy-hungry and more deterministic than AI meet the need? |
| [STR-1.04](/en/v2/str-1-04/) | Has a multidisciplinary, multicultural and inclusive team been formed? |
| [STR-1.05.3](/en/v2/str-1-05-3/) | Are the multidisciplinary leads identified and integrated into CSR governance? |
| [STR-2.01.2](/en/v2/str-2-01-2/) | Are the security, confidentiality and ethical risks related to data identified across the whole life cycle? |
| [STR-4.01](/en/v2/str-4-01/) | Is multi-stakeholder AI governance consulted for every AI system, from the experimentation phase onwards? |
| [STR-4.02](/en/v2/str-4-02/) | Does a process for controlling the creation and use of AI prevent “shadow AI”? |
| [STR-4.03](/en/v2/str-4-03/) | Does AI governance frame the uses: security, technical consistency, regulations, good practices? |
| [STR-6.02](/en/v2/str-6-02/) | Are the internal socio-technical impacts of AI taken into account with all the stakeholders? |
| [STR-6.05](/en/v2/str-6-05/) | Do users have an anonymous and secure alert system in the event of an infringement of fundamental rights? |
| [UX-1.03.2](/en/v2/ux-1-03-2/) | Can everyone freely choose not to be subject to profiling or to practices that change their behaviour? |

## BCK-1.01: name of a tool

31 December 2026, in the full wording of [BCK-1.01](/en/v2/bck-1-01/). V1 keeps the mistake, because it is frozen.

- **Before**: Adversial Robustness Toolbox
- **After**: Adversarial Robustness Toolbox

## FRT-2.01: number of the directive

31 December 2026, in the questions by theme of [FRT-2.01](/en/v2/frt-2-01/). The original text referred to “the accessibility of digital products and services”, and therefore to Directive 2019/882. The number distinguishes it from 2016/2102, which covers public sector websites and applications.

- **Before**: the European accessibility directive
- **After**: the European Accessibility Act (Directive (EU) 2019/882)
- **Reference documents added**: two pages from the European Commission, a summary from the European Parliament, Directive 2016/2102 and a factsheet from the DGCCRF.

## Report an error

Does a correction seem wrong to you? Follow the [contribution guide](/en/contribuer/). The list of [points still open](https://github.com/Institut-du-Numerique-Responsable/ria31/blob/main/docs/points-ouverts-v2.md) is on GitHub, in French.
