from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("agents", "0001_initial")]

    operations = [
        migrations.AddField(
            model_name="agentprofile",
            name="specialization_other",
            field=models.CharField(blank=True, max_length=120),
        ),
        migrations.AlterField(
            model_name="agentprofile",
            name="specialization",
            field=models.CharField(
                choices=[
                    ("PLAYERS", "Joueurs"),
                    ("COACHES", "Entraîneurs"),
                    ("BOTH", "Joueurs & Entraîneurs"),
                    ("OTHER", "Autres"),
                ],
                default="BOTH",
                max_length=10,
            ),
        ),
    ]
