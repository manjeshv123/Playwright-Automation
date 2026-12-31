# Prompt engineering frameworks (step by step) 


# Prompt : A prompt is an instruction written in natural language to share with a model to guide its response. 

# Prompt engineering : Prompt engineering is all about skill or kinds of templates to design the prompt in a structured way to share enough details with a model to get the solution. 

There are a couple of frameworks available to write a better prompt. 

# Prompt engineering frameworks

There are so many frameworks available currently, but mainly we are going to talk about two important frameworks here. 

1. RACE Framework
2. CLEAR Framework

1. RACE Framework

R - role
A - action
C - context
E - example

//Before Prompt engineering framework


//Problem statement : Read the below user story and write all possible positive, negative, and edge case scenarios for the given user story. 

Userstory: Description: As an existing user, I want to log in to my Creatio CRM account using my business email and password through a secure and well-designed form.

Acceptance Criteria:
	The form should have a header with the title "LOG IN TO YOUR ACCOUNT".
	Fields required for login include " BUSINESS EMAIL" , " PASSWORD" textboxes along with label on top of each textbox and ‘LOG IN’ button.
	Password textbox should have ‘eye’ icon to display the password entered in textbox
	Provide "Forgot password" link to reset the password on top of Password textbox
	Below ‘LOG IN’ button add label ‘or log in using’ to login with other options
	LinkedIn, Google, and Facebook logo’s should be added as icons with hyperlink below ‘LOG IN’ button along with labels.
	Below social media icons add label ‘Don’t have an account?’ to create new account
	Add ‘SIGN UP’ link to create new account below the label ‘Don’t have an account?’
	Add ‘cookie settings’ icon without label to change consent at the bottom left corner to view, withdraw, change cookie consent settings.
	Add ‘creatio chatbot’ icon without label to help customers FAQ’s at the bottom right corner.

//After RACE Framework
======================

Role : Currently, you can work as a senior quality analyst with more than 14 years of experience in the software testing area. 

Context : The application I am currently working on is Create Your CRM, which is related to the CRM domain. This application is going to provide CRM solutions, something like marketing, sales, collecting the feedback from the customers, maintaining the customer data, and all other CRM-related stuff. Currently, we are designing a login page for the same application. Now I want to validate the login-related validations as part of my regular QA task. 

Action : Read the below user story and write all the positive, negative, and edge case scenarios for the given user story. 

Userstory: Description: As an existing user, I want to log in to my Creatio CRM account using my business email and password through a secure and well-designed form.

Acceptance Criteria:
	The form should have a header with the title "LOG IN TO YOUR ACCOUNT".
	Fields required for login include " BUSINESS EMAIL" , " PASSWORD" textboxes along with label on top of each textbox and ‘LOG IN’ button.
	Password textbox should have ‘eye’ icon to display the password entered in textbox
	Provide "Forgot password" link to reset the password on top of Password textbox
	Below ‘LOG IN’ button add label ‘or log in using’ to login with other options
	LinkedIn, Google, and Facebook logo’s should be added as icons with hyperlink below ‘LOG IN’ button along with labels.
	Below social media icons add label ‘Don’t have an account?’ to create new account
	Add ‘SIGN UP’ link to create new account below the label ‘Don’t have an account?’
	Add ‘cookie settings’ icon without label to change consent at the bottom left corner to view, withdraw, change cookie consent settings.
	Add ‘creatio chatbot’ icon without label to help customers FAQ’s at the bottom right corner.

Examples : I want all the test cases in CSV format to upload all the test cases with detailed test steps directly into Azure TFS. Please try to follow the below format, which I have mentioned as sample test cases. Try to write all the possible test cases in the same format strictly so that I can directly upload the same in Azure TFS. 

sample-test-cases.csv
=====================
ID,Work Item Type,Title,Test Step,Step Action,Step Expected,Area Path,Assigned To,State
"22","Test Case","Verify the cookies consent pop-up is displayed on the login page.",,,,"Creatio CRM","Bharath Reddy K <bharattechacademy11@outlook.com>","Design"
,,,"1","Launch the Chrome browser. ","Chrome browser should be launched successfully. ",,,
,,,"2","Enter URL https://accounts.creatio.com/login/alm And launch the application. ","User should be able to launch the application successfully. ",,,
,,,"3","Verify the cookies consent pop-up is displayed on the login page. ","Cookies consent pop-up should be successfully displayed. ",,,
,,,"4",,,,,
"23","Test Case","Verify the consent message displayed in the cookies pop-up.",,,,"Creatio CRM","Bharath Reddy K <bharattechacademy11@outlook.com>","Design"
,,,"1","Launch the Chrome browser. ","Chrome browser should be launched successfully. ",,,
,,,"2","Enter URL https://accounts.creatio.com/login/alm And launch the application. ","User should be able to launch the application successfully. ",,,
,,,"3","Verify the cookies consent pop-up is displayed on the login page. ","Cookies consent pop-up should be successfully displayed. ",,,
,,,"4","Verify the consent message displayed in the cookies pop-up. ","Consent message should be displayed as below. 

",,,



2. CLEAR Framework

C - Context 
L - Limitations 
E - Examples 
A - Action
R - Role 

//After CLEAR Framework
======================

Role : Currently, you can work as a senior quality analyst with more than 14 years of experience in the software testing area. 

Context : The application I am currently working on is Create Your CRM, which is related to the CRM domain. This application is going to provide CRM solutions, something like marketing, sales, collecting the feedback from the customers, maintaining the customer data, and all other CRM-related stuff. Currently, we are designing a login page for the same application. Now I want to validate the login-related validations as part of my regular QA task. 

Action : Read the below user story and write all the positive, negative, and edge case scenarios for the given user story. 

Userstory: Description: As an existing user, I want to log in to my Creatio CRM account using my business email and password through a secure and well-designed form.

Acceptance Criteria:
	The form should have a header with the title "LOG IN TO YOUR ACCOUNT".
	Fields required for login include " BUSINESS EMAIL" , " PASSWORD" textboxes along with label on top of each textbox and ‘LOG IN’ button.
	Password textbox should have ‘eye’ icon to display the password entered in textbox
	Provide "Forgot password" link to reset the password on top of Password textbox
	Below ‘LOG IN’ button add label ‘or log in using’ to login with other options
	LinkedIn, Google, and Facebook logo’s should be added as icons with hyperlink below ‘LOG IN’ button along with labels.
	Below social media icons add label ‘Don’t have an account?’ to create new account
	Add ‘SIGN UP’ link to create new account below the label ‘Don’t have an account?’
	Add ‘cookie settings’ icon without label to change consent at the bottom left corner to view, withdraw, change cookie consent settings.
	Add ‘creatio chatbot’ icon without label to help customers FAQ’s at the bottom right corner.

Examples : I want all the test cases in CSV format to upload all the test cases with detailed test steps directly into Azure TFS. Please try to follow the below format, which I have mentioned as sample test cases. Try to write all the possible test cases in the same format strictly so that I can directly upload the same in Azure TFS. 

sample-test-cases.csv
=====================
ID,Work Item Type,Title,Test Step,Step Action,Step Expected,Area Path,Assigned To,State
"22","Test Case","Verify the cookies consent pop-up is displayed on the login page.",,,,"Creatio CRM","Bharath Reddy K <bharattechacademy11@outlook.com>","Design"
,,,"1","Launch the Chrome browser. ","Chrome browser should be launched successfully. ",,,
,,,"2","Enter URL https://accounts.creatio.com/login/alm And launch the application. ","User should be able to launch the application successfully. ",,,
,,,"3","Verify the cookies consent pop-up is displayed on the login page. ","Cookies consent pop-up should be successfully displayed. ",,,
,,,"4",,,,,
"23","Test Case","Verify the consent message displayed in the cookies pop-up.",,,,"Creatio CRM","Bharath Reddy K <bharattechacademy11@outlook.com>","Design"
,,,"1","Launch the Chrome browser. ","Chrome browser should be launched successfully. ",,,
,,,"2","Enter URL https://accounts.creatio.com/login/alm And launch the application. ","User should be able to launch the application successfully. ",,,
,,,"3","Verify the cookies consent pop-up is displayed on the login page. ","Cookies consent pop-up should be successfully displayed. ",,,
,,,"4","Verify the consent message displayed in the cookies pop-up. ","Consent message should be displayed as below. 

",,,

Limitations :

1. Each and every test case must have the below three steps. 

    1. Launch the Chrome browser. 
    2. Enter URL https://accounts.creatio.com/login/alm And launch the application.
    3. Verify the cookies pop-up is displayed and close the same. 

2. Every time, while generating the test cases, don't write more than 10 test cases per user story. To cover all possible validations, try to write a test case with more steps. Try to include multiple validations under one single test case. 