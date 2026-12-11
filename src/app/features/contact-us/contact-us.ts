import { Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  imports: [FormsModule],
  selector: "app-contact-us",
  styleUrl: "./contact-us.css",
  templateUrl: "./contact-us.html",
})
export class ContactUs {
  protected readonly sent = signal(false);

  protected form = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  protected submit(): void {
    if (
      !this.form.name.trim() ||
      !this.form.email.trim() ||
      !this.form.message.trim()
    ) {
      return;
    }

    this.sent.set(true);
    this.form = { name: "", email: "", subject: "", message: "" };
  }
}
