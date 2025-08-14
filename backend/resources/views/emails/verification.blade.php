<!DOCTYPE html>
<html>
<head>
    <title>Employee Verification Code</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f7f7f7;
            margin: 0;
            padding: 0;
            color: #171717;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            background-color: #171717;
            padding: 20px;
            text-align: center;
        }
        .logo-placeholder {
            width: 150px;
            height: 60px;
            background-color: #a49672;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
        }
        .content {
            padding: 30px;
        }
        h2 {
            color: #171717;
            margin-top: 0;
            font-size: 24px;
            border-bottom: 2px solid #a49672;
            padding-bottom: 10px;
        }
        .verification-code {
            background-color: #f0f0f0;
            border-left: 4px solid #a49672;
            padding: 15px;
            text-align: center;
            font-size: 28px;
            margin: 20px 0;
            font-weight: bold;
            letter-spacing: 2px;
        }
        p {
            line-height: 1.6;
            margin: 15px 0;
        }
        .footer {
            background-color: #a39c99;
            padding: 15px;
            text-align: center;
            color: white;
            font-size: 14px;
        }
        .signature {
            margin-top: 25px;
            padding-top: 15px;
            border-top: 1px solid #e0e0e0;
        }
        .company-name {
            color: #a49672;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
             <img src="{{ asset('menara/Frame 30 (2).svg') }}" alt="Logo">
        </div>
        <div class="content">
            <h2>Code de vérification employé</h2>
            <p>Cher Employé,</p>
            <p>Votre code de vérification est :</p>
            <div class="verification-code">{{ $code }}</div>
            <p>Ce code expirera dans <strong>15 minutes</strong>. Veuillez l'utiliser pour vérifier votre compte.</p>
            <p>Si vous n'avez pas demandé ce code de vérification, veuillez ignorer cet email.</p>
            <div class="signature">
                <p>Cordialement,<br><span class="company-name">L'équipe Menara</span></p>
            </div>
        </div>
        <div class="footer">
            &copy; 2025 Menara. Tous droits réservés.
        </div>
    </div>
</body>
</html>