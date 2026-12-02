---
title: ارتباط با ما
menu: ارتباط با ما
form:
  name: contact-form
  fields:
    - name: name
      label: نام و نام خانوادگی
      type: text
      validate: { required: true }
    - name: phone
      label: شماره تماس
      type: text
      validate: { required: true }
    - name: email
      label: ایمیل
      type: email
    - name: message
      label: پیام یا لیست اقلام درخواستی
      type: textarea
      validate: { required: true }
  buttons:
    - type: submit
      value: ارسال پیام
  process:
    - email:
        from: "{{ config.plugins.email.from }}"
        to: "{{ config.site.contact.email }}"
        subject: "[تماس از سایت شیراز ارت] {{ form.value.name|e }}"
        body: "{% include 'forms/data.html.twig' %}"
    - message: 'پیام شما با موفقیت ارسال شد.'
---

برای مشاوره رایگان، استعلام قیمت روز و هماهنگی بازدید کارشناسی، فرم زیر را تکمیل کنید.
