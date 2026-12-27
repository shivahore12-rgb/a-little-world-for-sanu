@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-12px);
    }
}

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Phone layout */
@media (max-width: 600px) {
    .letter-card {
        padding: 22px;
    }

    #love-letter {
        font-size: 13px;
        line-height: 2;
    }

    .section {
        padding: 65px 16px;
    }

    h2 {
        font-size: 37px;
    }
}