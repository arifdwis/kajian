<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'whatsapp' => [
        'enabled' => filter_var(env('WA_ENABLED', false), FILTER_VALIDATE_BOOLEAN),
        'url' => env('WA_GATEWAY_URL', 'http://localhost:3000'),
        'user' => env('WA_GATEWAY_USER'),
        'pass' => env('WA_GATEWAY_PASS'),
        'device_id' => env('WA_DEVICE_ID', '28a3dfec-ec35-4434-84b6-ce40130ae27c'),
        'sender_name' => env('WA_SENDER_NAME', '~wabis'),
        'sender_phone' => env('WA_SENDER_PHONE', '6285121942579'),
        'delay_min' => (int) env('WA_DELAY_MIN', 15),
        'delay_max' => (int) env('WA_DELAY_MAX', 35),
        'min_interval_per_recipient' => (int) env('WA_MIN_INTERVAL_PER_RECIPIENT', 60),
        'max_per_recipient_per_hour' => (int) env('WA_MAX_PER_RECIPIENT_PER_HOUR', 10),
        'global_max_per_day' => (int) env('WA_GLOBAL_MAX_PER_DAY', 80),
        'dedup_minutes' => (int) env('WA_DEDUP_MINUTES', 30),
        'quiet_start' => env('WA_QUIET_START', 21),
        'quiet_end' => env('WA_QUIET_END', 7),
        'timezone' => env('WA_TIMEZONE', 'Asia/Makassar'),
    ],

];
