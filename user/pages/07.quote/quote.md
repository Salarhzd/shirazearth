---
title: درخواست پیش‌فاکتور رایگان
menu: پیش‌فاکتور
visible: false
template: quote
metadata:
  description: 'درخواست پیش‌فاکتور رایگان تجهیزات ارتینگ، صاعقه‌گیر، سرج ارستر و خدمات چاه ارت در شیراز؛ فقط نام و شماره موبایل.'
form:
  name: quote-form
  fields:
    - name: fullname
      label: نام و نام خانوادگی
      type: text
      validate: { required: true }
    - name: phone
      label: شماره موبایل
      type: text
      placeholder: '09xxxxxxxxx'
      validate: { required: true, pattern: '^09[0-9]{9}$' }
    - name: service
      label: نوع درخواست
      type: select
      options:
        equipment: خرید تجهیزات ارتینگ
        earthwell: اجرای چاه ارت
        certificate: تست و تاییدیه چاه ارت
        lightning: صاعقه‌گیر
        surge: سرج ارستر
    - name: message
      label: توضیحات یا لیست اقلام (اختیاری)
      type: textarea
    - name: honeypot
      type: honeypot
  buttons:
    - type: submit
      value: ارسال درخواست
  process:
    - email:
        from: "{{ config.plugins.email.from }}"
        to: "{{ config.site.contact.email }}"
        subject: "[پیش‌فاکتور] {{ form.value.fullname|e }} - {{ form.value.phone|e }}"
        body: "{% include 'forms/data.html.twig' %}"
    - message: 'درخواست شما ثبت شد. همکاران ما در ساعات کاری با شما تماس می‌گیرند.'
---

فقط نام و شماره موبایل کافی است؛ لیست اقلام یا توضیح پروژه را اگر دارید بنویسید تا پیش‌فاکتور دقیق‌تر شود.
