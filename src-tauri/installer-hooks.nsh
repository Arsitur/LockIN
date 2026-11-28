!macro NSIS_HOOK_POSTINSTALL
  Push $R0
  Push $R1
  ClearErrors
  ReadRegDWORD $R0 HKCU "Software\LockIN" "StartWithWindows"
  ${If} ${Errors}
    StrCpy $R0 1
  ${EndIf}
  ${If} $R0 == 1
    WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "LockIN" '"$INSTDIR\lockin.exe" --startup'
  ${EndIf}
  ${If} ${Silent}
    ClearErrors
    ${GetOptions} $CMDLINE "/R" $R1
    ${If} ${Errors}
      Exec '"$INSTDIR\lockin.exe"'
    ${EndIf}
  ${EndIf}
  Pop $R1
  Pop $R0
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  Push $R0
  ReadRegStr $R0 HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "LockIN"
  ${If} $R0 == '"$INSTDIR\lockin.exe" --startup'
    DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "LockIN"
  ${EndIf}
  Pop $R0
!macroend
